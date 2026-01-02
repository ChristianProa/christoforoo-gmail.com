
import React, { useState, useCallback } from 'react';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import { QuizMode, Answer } from './types';
import { SECTIONS } from './data/sections';

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<'home' | 'quiz' | 'results'>('home');
  const [quizSettings, setQuizSettings] = useState<{
    mode: QuizMode;
    sectionId?: string;
    subsectionId?: string;
    questionIds: string[];
  } | null>(null);
  const [userAnswers, setUserAnswers] = useState<Answer[]>([]);
  
  const handleStartQuiz = useCallback((mode: QuizMode, sectionId?: string, subsectionId?: string) => {
    let questionIds: string[] = [];

    const allQuestions = SECTIONS.flatMap(s => s.subsections.flatMap(sub => sub.questions.map(q => q.id)));

    switch (mode) {
      case QuizMode.PRACTICE_SUBSECTION:
        if (sectionId && subsectionId) {
            const section = SECTIONS.find(s => s.id === sectionId);
            const subsection = section?.subsections.find(sub => sub.id === subsectionId);
            questionIds = subsection?.questions.map(q => q.id) || [];
        }
        break;
      case QuizMode.EXAM_SECTION:
         if (sectionId) {
            const section = SECTIONS.find(s => s.id === sectionId);
            questionIds = section?.subsections.flatMap(sub => sub.questions.map(q => q.id)) || [];
        }
        break;
      case QuizMode.FULL_EXAM:
        questionIds = allQuestions;
        break;
    }
    
    setQuizSettings({ mode, sectionId, subsectionId, questionIds });
    setUserAnswers([]);
    setQuizState('quiz');
  }, []);

  const handleQuizComplete = useCallback((answers: Answer[]) => {
    setUserAnswers(answers);
    setQuizState('results');
  }, []);

  const handleRestart = useCallback(() => {
    setQuizState('home');
    setQuizSettings(null);
    setUserAnswers([]);
  }, []);
  
  const handleRetryIncorrect = useCallback(() => {
    if (!quizSettings) return;

    const incorrectQuestionIds = userAnswers
      .filter(a => !a.isCorrect)
      .map(a => a.questionId);

    if (incorrectQuestionIds.length > 0) {
      setQuizSettings({ ...quizSettings, questionIds: incorrectQuestionIds });
      setUserAnswers([]);
      setQuizState('quiz');
    }
  }, [userAnswers, quizSettings]);


  const renderContent = () => {
    switch (quizState) {
      case 'quiz':
        return quizSettings && <QuizScreen settings={quizSettings} onComplete={handleQuizComplete} onExit={handleRestart} />;
      case 'results':
        return quizSettings && <ResultsScreen answers={userAnswers} questionIds={quizSettings.questionIds} onRestart={handleRestart} onRetryIncorrect={handleRetryIncorrect} />;
      default:
        return <HomeScreen onStartQuiz={handleStartQuiz} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
       <header className="w-full max-w-7xl mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-red-500">
            Enterprise Networking Exam Prep
        </h1>
        <p className="text-center text-gray-400 mt-2">
            <span>Aplicación de estudio para el examen</span> / <span>Examen studie applicatie</span>
        </p>
      </header>
      <main className="w-full max-w-7xl">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
