import React from 'react';
import type { TriviaQuestion, AnswerKey } from '../types';

interface QuizCardProps {
  question: TriviaQuestion;
  onAnswerSelect: (answer: AnswerKey) => void;
  selectedAnswer: AnswerKey | null;
  isAnswered: boolean;
  timeLeft: number;
  timeLimit: number;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, onAnswerSelect, selectedAnswer, isAnswered, timeLeft, timeLimit }) => {
  const { question: questionText, options, correctAnswer } = question;

  const getButtonClass = (optionKey: AnswerKey): string => {
    const baseClass = "w-full text-left p-4 my-2 rounded-lg border-2 transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent";

    if (!isAnswered) {
      return `${baseClass} bg-white/20 border-transparent hover:bg-white/30 hover:scale-105`;
    }

    const isCorrect = optionKey === correctAnswer;
    const isSelected = optionKey === selectedAnswer;

    if (isCorrect) {
      return `${baseClass} bg-green-500 border-green-400 scale-105 shadow-lg ring-2 ring-white animate-correct-pop`;
    }
    if (isSelected && !isCorrect) {
      return `${baseClass} bg-red-500 border-red-400`;
    }
    
    return `${baseClass} bg-white/10 border-transparent opacity-60`;
  };

  const progress = (timeLeft / timeLimit) * 100;
  const progressBarColor = progress < 25 ? 'bg-red-500 animate-pulse-slow' : progress < 50 ? 'bg-yellow-500' : 'bg-green-500';

  return (
    <div className="flex flex-col flex-grow">
      <div className="w-full bg-black/20 rounded-full h-3 mb-6 overflow-hidden animate-fade-in">
        <div
          className={`h-3 rounded-full ${progressBarColor}`}
          style={{ width: `${progress}%`, transition: isAnswered || timeLeft <= 0 ? 'none' : 'width 1s linear' }}
        />
      </div>

      <h2
        className="text-2xl md:text-3xl font-semibold mb-6 text-center text-shadow animate-fade-in"
        style={{ animationDelay: '150ms' }}
      >
        {questionText}
      </h2>
      <div className="flex-grow flex flex-col justify-center">
        {(Object.keys(options) as AnswerKey[]).map((key, index) => (
          <button
            key={key}
            onClick={() => onAnswerSelect(key)}
            disabled={isAnswered}
            className={`${getButtonClass(key)} animate-fade-in`}
            style={{ animationDelay: `${300 + index * 100}ms` }}
          >
            <span className="font-bold mr-3">{key}.</span> {options[key]}
          </button>
        ))}
      </div>
       {isAnswered && (
          <div className="mt-4 text-center text-lg font-bold animate-fade-in">
            {selectedAnswer === correctAnswer ? (
              <p className="text-green-300">🎉 Correct! 🎉</p>
            ) : selectedAnswer !== null ? (
              <p className="text-red-300">Sorry, that's not right. The correct answer was {correctAnswer}.</p>
            ) : (
              <p className="text-yellow-300">⏰ Time's Up! The correct answer was {correctAnswer}.</p>
            )}
          </div>
        )}
    </div>
  );
};

export default QuizCard;