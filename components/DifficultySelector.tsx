
import React from 'react';
import type { Difficulty } from '../types';

interface DifficultySelectorProps {
  onSelectDifficulty: (difficulty: Difficulty) => void;
}

const DifficultySelector: React.FC<DifficultySelectorProps> = ({ onSelectDifficulty }) => {
  const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];
  const colors = {
    Easy: 'bg-green-500 hover:bg-green-600 focus:ring-green-400',
    Medium: 'bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-400',
    Hard: 'bg-red-500 hover:bg-red-600 focus:ring-red-400',
  }

  return (
    <div className="text-center flex flex-col items-center justify-center h-full animate-fade-in">
      <h2 className="text-3xl font-bold mb-6">Select a Difficulty</h2>
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-md">
        {difficulties.map((level) => (
          <button
            key={level}
            onClick={() => onSelectDifficulty(level)}
            className={`w-full px-8 py-4 text-white font-bold rounded-full shadow-lg transform transition-all duration-200 ease-in-out hover:scale-105 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-transparent ${colors[level]}`}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DifficultySelector;
