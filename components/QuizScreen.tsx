
import React from 'react';
import { useQuiz } from '../hooks/useQuiz';
import QuestionCard from './QuestionCard';
import { QuizMode, Answer } from '../types';

interface QuizScreenProps {
  settings: {
    mode: QuizMode;
    sectionId?: string;
    subsectionId?: string;
    questionIds: string[];
  };
  onComplete: (answers: Answer[]) => void;
  onExit: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ settings, onComplete, onExit }) => {
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    userAnswers,
    isReviewing,
    handleSelectAnswer,
    handleNextQuestion,
    handlePrevQuestion,
    toggleReview,
    handleSubmit,
    isFlagged,
    toggleFlag,
  } = useQuiz(settings.questionIds, onComplete);

  if (!currentQuestion) {
    return <div className="text-center p-8"><span>Cargando preguntas...</span> / <span>Vragen laden...</span></div>;
  }
  
  const selectedOption = userAnswers[currentQuestionIndex]?.selectedOption || null;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-gray-800 p-6 rounded-lg shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <button onClick={onExit} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition duration-300 flex items-center text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Salir</span> / <span className="italic">Menu</span>
          </button>
          <div className="text-lg font-bold text-gray-300">
            <span>Pregunta</span> / <span>Vraag</span> {currentQuestionIndex + 1} / {totalQuestions}
          </div>
          <button onClick={() => toggleFlag(currentQuestion.id)} className="p-2 rounded-full hover:bg-gray-700">
            <svg className={`w-6 h-6 ${isFlagged ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h1a1 1 0 001-1V4a1 1 0 00-1-1H3zM6.293 4.293a1 1 0 011.414 0L12 8.586l4.293-4.293a1 1 0 111.414 1.414L13.414 10l4.293 4.293a1 1 0 01-1.414 1.414L12 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L10.586 10 6.293 5.707a1 1 0 010-1.414z" />
            </svg>
          </button>
        </div>
        
        <div className="w-full bg-gray-700 h-2 rounded-full mb-6">
            <div 
                className="bg-red-600 h-2 rounded-full" 
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            ></div>
        </div>

        <QuestionCard
          question={currentQuestion}
          selectedOption={selectedOption}
          onSelectOption={(option) => handleSelectAnswer(currentQuestion.id, option)}
          isReviewing={isReviewing}
        />

        {isReviewing && (
          <div className="mt-6 p-4 bg-gray-900 rounded-lg">
            <h3 className="font-bold text-lg text-brand-secondary">
              <span>Explicación</span> / <span>Uitleg</span>
            </h3>
            <p className="mt-2 text-gray-300">{currentQuestion.explanation_es}</p>
            <p className="mt-2 text-gray-400 italic">{currentQuestion.explanation_nl}</p>
          </div>
        )}

        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePrevQuestion}
            disabled={currentQuestionIndex === 0}
            className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded disabled:bg-gray-700 disabled:cursor-not-allowed transition duration-300"
          >
            <span>Anterior</span> / <span>Vorige</span>
          </button>

          <button
            onClick={toggleReview}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition duration-300"
          >
            {isReviewing ? 'Ocultar Explicación / Verberg Uitleg' : 'Revisar / Nakijken'}
          </button>
          
          {currentQuestionIndex === totalQuestions - 1 ? (
             <button
              onClick={handleSubmit}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition duration-300"
            >
              <span>Finalizar</span> / <span>Beëindigen</span>
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded transition duration-300"
            >
              <span>Siguiente</span> / <span>Volgende</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizScreen;
