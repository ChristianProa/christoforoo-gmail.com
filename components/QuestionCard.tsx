
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
  onSelectOption: (option: 'A' | 'B' | 'C' | 'D') => void;
  isReviewing: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, selectedOption, onSelectOption, isReviewing }) => {
  const getOptionClasses = (optionLabel: 'A' | 'B' | 'C' | 'D') => {
    const base = 'w-full text-left p-4 my-2 rounded-lg border-2 border-gray-600 transition duration-300';
    
    if (isReviewing) {
      if (optionLabel === question.correct_option) {
        return `${base} bg-green-800 border-green-500`;
      }
      if (optionLabel === selectedOption && optionLabel !== question.correct_option) {
        return `${base} bg-red-800 border-red-500`;
      }
      return `${base} bg-gray-700`;
    }

    if (optionLabel === selectedOption) {
      return `${base} bg-blue-800 border-blue-500`;
    }
    
    return `${base} bg-gray-700 hover:bg-gray-600 hover:border-gray-500`;
  };

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-semibold mb-2">{question.question_es}</h2>
      <p className="text-lg sm:text-xl text-gray-400 mb-6 italic">{question.question_nl}</p>
      <div className="space-y-3">
        {question.options.map(option => (
          <button
            key={option.label}
            onClick={() => onSelectOption(option.label)}
            className={getOptionClasses(option.label)}
            disabled={isReviewing}
          >
            <div className="flex items-start">
              <span className="font-bold mr-3">{option.label}.</span>
              <div>
                <p>{option.text_es}</p>
                <p className="text-gray-400 italic">{option.text_nl}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
