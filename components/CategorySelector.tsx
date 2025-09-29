import React from 'react';
import { questions } from '../data/questions';

interface CategorySelectorProps {
  onSelectCategory: (category: string) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ onSelectCategory }) => {
  
  const predefinedCategories = [...new Set(questions.map(q => q.category))];
  predefinedCategories.sort(); // Sort alphabetically
  predefinedCategories.push('Random'); // Add Random at the end

  return (
    <div className="text-center flex flex-col items-center justify-center h-full animate-fade-in">
      <h2 className="text-3xl font-bold mb-6">Select a Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-lg mb-6">
        {predefinedCategories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className="px-6 py-3 bg-white/20 text-white font-bold rounded-lg shadow-md transform transition-all duration-200 ease-in-out hover:bg-white/30 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white"
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
