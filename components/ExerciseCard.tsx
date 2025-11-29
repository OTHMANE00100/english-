import React, { useState, useEffect, useRef } from 'react';
import { Exercise, ExerciseType } from '../types';
import { generateSpeech } from '../services/gemini';
import { Volume2, HelpCircle, CheckCircle2, XCircle, ArrowRight, Loader2, BookOpen } from 'lucide-react';
import clsx from 'clsx';

interface ExerciseCardProps {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
  onNext: () => void;
  onBack: () => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onComplete, onNext, onBack }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loadingAudio, setLoadingAudio] = useState(false);

  // Reset state when exercise changes
  useEffect(() => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setShowExplanation(false);
    setAudioUrl(null);
    setIsPlayingAudio(false);
  }, [exercise.id]);

  // Auto-generate audio for Listening exercises
  useEffect(() => {
    let active = true;
    const fetchAudio = async () => {
      if ((exercise.type === ExerciseType.LISTENING || exercise.type === ExerciseType.SPEAKING) && active) {
        setLoadingAudio(true);
        const textToRead = `${exercise.scenario}. ${exercise.question}`;
        const base64 = await generateSpeech(textToRead);
        if (active && base64) {
          const url = `data:audio/mp3;base64,${base64}`;
          setAudioUrl(url);
        }
        if (active) setLoadingAudio(false);
      }
    };
    fetchAudio();
    return () => { active = false; };
  }, [exercise]);

  const handleOptionClick = (option: string) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted) return;
    setIsSubmitted(true);
    const correct = selectedOption === exercise.correctAnswer;
    onComplete(correct);
    if (!correct) {
      setShowExplanation(true);
    }
  };

  const playAudio = () => {
    if (!audioUrl) return;
    const audio = new Audio(audioUrl);
    setIsPlayingAudio(true);
    audio.onended = () => setIsPlayingAudio(false);
    audio.play().catch(e => {
        console.error("Audio play error", e);
        setIsPlayingAudio(false);
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-4 flex flex-col min-h-[80vh]">
      
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <button 
            onClick={onBack} 
            className="flex items-center gap-2 text-white/90 hover:text-white font-medium bg-black/20 hover:bg-black/30 px-4 py-2 rounded-lg backdrop-blur-sm transition-all text-sm"
        >
          ← Change Level
        </button>
        <span className="px-4 py-1.5 bg-blue-600/90 text-white shadow-lg rounded-full text-xs font-bold uppercase tracking-wider border border-blue-400">
          {exercise.type}
        </span>
      </div>

      {/* Main Card */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 overflow-hidden mb-6 flex-1 flex flex-col">
        {/* Scenario Header */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 border-b border-gray-200">
             <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                    <BookOpen className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Scenario</h3>
                    <p className="text-gray-800 text-lg leading-relaxed italic font-medium">
                        "{exercise.scenario}"
                    </p>
                </div>
             </div>
        </div>

        <div className="p-6 md:p-8 flex-1 flex flex-col">
          <div className="mb-6">
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">Question</h3>
            <p className="text-xl md:text-2xl font-bold text-black leading-snug">
              {exercise.question}
            </p>
          </div>

          {/* Audio Player */}
          {(exercise.type === ExerciseType.LISTENING || exercise.type === ExerciseType.SPEAKING) && (
             <div className="mb-6">
                 <button 
                   onClick={playAudio}
                   disabled={loadingAudio || !audioUrl}
                   className={clsx(
                     "flex items-center gap-3 px-5 py-3 rounded-xl font-bold transition-all w-full md:w-auto justify-center md:justify-start shadow-sm",
                     loadingAudio 
                        ? "bg-gray-100 text-gray-400 border border-gray-200" 
                        : "bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
                   )}
                 >
                   {loadingAudio ? <Loader2 className="w-5 h-5 animate-spin" /> : <Volume2 className={clsx("w-6 h-6", isPlayingAudio && "animate-pulse")} />}
                   {loadingAudio ? "Loading Audio..." : isPlayingAudio ? "Playing Audio..." : "Listen to Question"}
                 </button>
             </div>
          )}

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-3 mt-2">
            {exercise.options.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrectOption = option === exercise.correctAnswer;
              
              let buttonStyle = "border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-black shadow-sm";
              if (isSubmitted) {
                if (isCorrectOption) buttonStyle = "bg-green-100 border-green-500 text-black font-bold ring-1 ring-green-500 shadow-md";
                else if (isSelected && !isCorrectOption) buttonStyle = "bg-red-50 border-red-500 text-black ring-1 ring-red-500 opacity-90";
                else buttonStyle = "border-gray-100 bg-gray-50 text-gray-400";
              } else if (isSelected) {
                buttonStyle = "border-blue-600 bg-blue-50 text-black ring-2 ring-blue-500 font-semibold shadow-md";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(option)}
                  disabled={isSubmitted}
                  className={clsx(
                    "w-full text-left p-4 md:p-5 rounded-xl border-2 transition-all duration-200 text-lg flex items-center justify-between group relative overflow-hidden",
                    buttonStyle
                  )}
                >
                  <span className="relative z-10">{option}</span>
                  {isSubmitted && isCorrectOption && <CheckCircle2 className="w-6 h-6 text-green-600 relative z-10" />}
                  {isSubmitted && isSelected && !isCorrectOption && <XCircle className="w-6 h-6 text-red-500 relative z-10" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Explanation Section */}
        {showExplanation && (
          <div className="bg-blue-900/5 p-6 border-t border-blue-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-start gap-3">
              <div className="bg-blue-100 p-1.5 rounded-full mt-1">
                 <HelpCircle className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <h4 className="font-bold text-blue-900 mb-1 text-sm uppercase tracking-wider">Grammar Explanation</h4>
                <p className="text-black text-lg leading-relaxed">{exercise.explanation}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="sticky bottom-6 mt-auto">
        <div className="bg-white/95 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/60 flex flex-col sm:flex-row gap-3 items-center justify-between">
            {!isSubmitted ? (
                <button
                    onClick={handleSubmit}
                    disabled={!selectedOption}
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg text-lg tracking-wide"
                >
                    Check Answer
                </button>
            ) : (
                <>
                    <button
                        onClick={() => setShowExplanation(!showExplanation)}
                        className="w-full sm:w-auto text-blue-700 hover:bg-blue-50 font-bold py-3 px-6 rounded-xl transition-colors border border-transparent hover:border-blue-100"
                    >
                        {showExplanation ? "Hide Explanation" : "Show Explanation"}
                    </button>
                    <button
                        onClick={onNext}
                        className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-lg transform active:scale-95"
                    >
                        Next Exercise <ArrowRight className="w-5 h-5" />
                    </button>
                </>
            )}
        </div>
      </div>

    </div>
  );
};

export default ExerciseCard;