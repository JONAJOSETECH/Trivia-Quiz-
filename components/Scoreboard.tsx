
import React from 'react';

interface ScoreboardProps {
  score: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score }) => {
  return (
    <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full text-lg font-bold">
      Score: <span className="text-yellow-300">{score}</span>
    </div>
  );
};

export default Scoreboard;
