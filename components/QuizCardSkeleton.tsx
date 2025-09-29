import React from 'react';

const QuizCardSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col flex-grow animate-pulse-slow">
      {/* Timer placeholder */}
      <div className="w-full bg-white/10 rounded-full h-3 mb-6"></div>

      {/* Question placeholder */}
      <div className="h-7 bg-white/10 rounded-md w-3/4 mx-auto mb-3"></div>
      <div className="h-7 bg-white/10 rounded-md w-1/2 mx-auto mb-8"></div>
      
      {/* Options placeholder */}
      <div className="flex-grow flex flex-col justify-center">
        <div className="h-14 bg-white/10 rounded-lg w-full my-2"></div>
        <div className="h-14 bg-white/10 rounded-lg w-full my-2"></div>
        <div className="h-14 bg-white/10 rounded-lg w-full my-2"></div>
        <div className="h-14 bg-white/10 rounded-lg w-full my-2"></div>
      </div>
    </div>
  );
};

export default QuizCardSkeleton;
