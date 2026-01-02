
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Question, Answer } from '../types';
import { ALL_QUESTIONS } from '../data/questions';

export const useQuiz = (questionIds: string[], onComplete: (answers: Answer[]) => void) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Answer[]>([]);
  const [isReviewing, setIsReviewing] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());

  useEffect(() => {
    const filteredQuestions = ALL_QUESTIONS.filter(q => questionIds.includes(q.id));
    // Simple shuffle
    const shuffledQuestions = [...filteredQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffledQuestions);
    
    const initialAnswers: Answer[] = shuffledQuestions.map(q => ({
        questionId: q.id,
        selectedOption: null,
        isCorrect: false,
    }));
    setUserAnswers(initialAnswers);
    setCurrentQuestionIndex(0);
    setIsReviewing(false);
    setFlaggedQuestions(new Set());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionIds.join(',')]);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);
  const totalQuestions = questions.length;

  const handleSelectAnswer = useCallback((questionId: string, selectedOption: 'A' | 'B' | 'C' | 'D') => {
    if (isReviewing) return;
    setUserAnswers(prevAnswers =>
      prevAnswers.map((ans, index) =>
        index === currentQuestionIndex
          ? { ...ans, selectedOption }
          : ans
      )
    );
  }, [currentQuestionIndex, isReviewing]);

  const handleNextQuestion = useCallback(() => {
    setIsReviewing(false);
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestionIndex, totalQuestions]);

  const handlePrevQuestion = useCallback(() => {
    setIsReviewing(false);
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);
  
  const toggleReview = useCallback(() => {
    setIsReviewing(prev => !prev);
  }, []);

  const toggleFlag = useCallback((questionId: string) => {
    setFlaggedQuestions(prev => {
        const newSet = new Set(prev);
        if (newSet.has(questionId)) {
            newSet.delete(questionId);
        } else {
            newSet.add(questionId);
        }
        return newSet;
    });
  }, []);

  const isFlagged = useMemo(() => currentQuestion && flaggedQuestions.has(currentQuestion.id), [currentQuestion, flaggedQuestions]);

  const handleSubmit = useCallback(() => {
    const evaluatedAnswers = userAnswers.map(ans => {
        const question = questions.find(q => q.id === ans.questionId);
        return {
            ...ans,
            isCorrect: question ? ans.selectedOption === question.correct_option : false,
        };
    });
    onComplete(evaluatedAnswers);
  }, [userAnswers, questions, onComplete]);

  return {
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
  };
};
