
import React, { useMemo } from 'react';
import { Answer, Question } from '../types';
import { ALL_QUESTIONS } from '../data/questions';
import { SECTIONS } from '../data/sections';

interface ResultsScreenProps {
  answers: Answer[];
  questionIds: string[];
  onRestart: () => void;
  onRetryIncorrect: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ answers, questionIds, onRestart, onRetryIncorrect }) => {
  
  const questions = useMemo(() => {
    return ALL_QUESTIONS.filter(q => questionIds.includes(q.id));
  }, [questionIds]);

  const correctAnswers = useMemo(() => answers.filter(a => a.isCorrect).length, [answers]);
  const totalAnswered = answers.length;
  const score = totalAnswered > 0 ? Math.round((correctAnswers / questions.length) * 100) : 0;

  const incorrectCount = questions.length - correctAnswers;

  const summaryBySection = useMemo(() => {
    const sectionResults: { [key: string]: { correct: number; total: number } } = {};

    questions.forEach(q => {
      if (!sectionResults[q.section]) {
        sectionResults[q.section] = { correct: 0, total: 0 };
      }
      sectionResults[q.section].total++;
    });

    answers.forEach(ans => {
      const question = questions.find(q => q.id === ans.questionId);
      if (question && ans.isCorrect) {
        sectionResults[question.section].correct++;
      }
    });
    
    return Object.entries(sectionResults).map(([sectionId, data]) => {
      const sectionInfo = SECTIONS.find(s => s.id === sectionId);
      return {
        ...data,
        id: sectionId,
        name_es: sectionInfo?.name_es || '',
        name_nl: sectionInfo?.name_nl || '',
        percentage: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0
      };
    });
  }, [answers, questions]);
  
  const getScoreColor = (percentage: number) => {
    if (percentage >= 75) return 'text-green-400';
    if (percentage >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center text-brand-secondary">
        <span>Resultados</span> / <span>Resultaten</span>
      </h2>
      <div className={`text-6xl font-bold text-center my-6 ${getScoreColor(score)}`}>
        {score}%
      </div>
      <div className="text-center text-xl mb-8">
        <p><span>Correctas: {correctAnswers}</span> / <span>Correct: {correctAnswers}</span></p>
        <p><span>Incorrectas: {incorrectCount}</span> / <span>Fout: {incorrectCount}</span></p>
        <p><span>Total: {questions.length}</span> / <span>Totaal: {questions.length}</span></p>
      </div>
      
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-center">
            <span>Resumen por Sección</span> / <span>Overzicht per Sectie</span>
        </h3>
        <div className="space-y-3">
          {summaryBySection.map(sec => (
            <div key={sec.id} className="bg-gray-700 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-bold">{sec.name_es} / {sec.name_nl}</p>
                        <p className="text-sm text-gray-400">{sec.correct} / {sec.total} <span>correctas</span> / <span>correct</span></p>
                    </div>
                    <div className={`font-bold text-lg ${getScoreColor(sec.percentage)}`}>{sec.percentage}%</div>
                </div>
                 <div className="w-full bg-gray-600 rounded-full h-2.5 mt-2">
                    <div className={`h-2.5 rounded-full ${sec.percentage >= 75 ? 'bg-green-500' : sec.percentage >=50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${sec.percentage}%` }}></div>
                </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
        <button
          onClick={onRestart}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded transition duration-300"
        >
          <span>Nuevo Examen</span> / <span>Nieuw Examen</span>
        </button>
         {incorrectCount > 0 && (
          <button
            onClick={onRetryIncorrect}
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-6 rounded transition duration-300"
          >
            <span>Reintentar Incorrectas</span> / <span>Probeer Fouten Opnieuw</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ResultsScreen;
