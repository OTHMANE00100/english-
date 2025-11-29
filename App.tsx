import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import LevelSelector from './components/LevelSelector';
import ExerciseCard from './components/ExerciseCard';
import ProgressDashboard from './components/ProgressDashboard';
import { generateExercise } from './services/gemini';
import { LevelConfig, Exercise, UserProgress } from './types';
import { INITIAL_PROGRESS } from './constants';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState<LevelConfig | null>(null);
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
  const [loading, setLoading] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('english_master_progress');
    return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
  });

  // Save progress on change
  useEffect(() => {
    localStorage.setItem('english_master_progress', JSON.stringify(progress));
  }, [progress]);

  const loadExercise = useCallback(async (level: LevelConfig) => {
    setLoading(true);
    setCurrentExercise(null);
    try {
      const exercise = await generateExercise(level);
      setCurrentExercise(exercise);
    } catch (error) {
      console.error("Failed to load exercise", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLevelSelect = (level: LevelConfig) => {
    setCurrentLevel(level);
    loadExercise(level);
  };

  const handleExerciseComplete = (isCorrect: boolean) => {
    if (!currentLevel) return;

    setProgress(prev => {
      const levelStats = prev.levelProgress[currentLevel.id] || { correct: 0, total: 0 };
      return {
        ...prev,
        totalExercises: prev.totalExercises + 1,
        correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
        levelProgress: {
          ...prev.levelProgress,
          [currentLevel.id]: {
            correct: levelStats.correct + (isCorrect ? 1 : 0),
            total: levelStats.total + 1
          }
        },
        history: [
          ...prev.history,
          { timestamp: Date.now(), level: currentLevel.id, correct: isCorrect }
        ]
      };
    });
  };

  const handleNextExercise = () => {
    if (currentLevel) {
      loadExercise(currentLevel);
    }
  };

  const handleBackToLevels = () => {
    setCurrentLevel(null);
    setCurrentExercise(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <Header 
        onProgressClick={() => setShowProgress(true)} 
        onHomeClick={handleBackToLevels}
      />

      <main className="flex-1 w-full relative z-10 pb-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
             <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 flex flex-col items-center">
                <Loader2 className="w-12 h-12 animate-spin mb-4 text-white" />
                <p className="text-xl font-medium animate-pulse">Creating your exercise...</p>
                <p className="text-sm text-blue-200 mt-2">Powered by Gemini AI</p>
             </div>
          </div>
        ) : !currentLevel ? (
          <LevelSelector 
            onSelectLevel={handleLevelSelect} 
            progress={progress}
          />
        ) : currentExercise ? (
          <ExerciseCard 
            exercise={currentExercise}
            onComplete={handleExerciseComplete}
            onNext={handleNextExercise}
            onBack={handleBackToLevels}
          />
        ) : (
            // Fallback empty state
            <div className="p-8 text-center text-white/80">Select a level to start</div>
        )}
      </main>

      {showProgress && (
        <ProgressDashboard 
          progress={progress} 
          onClose={() => setShowProgress(false)} 
        />
      )}
    </div>
  );
};

export default App;