
import React, { useState } from 'react';
import { QuizMode } from '../types';
import { SECTIONS } from '../data/sections';

interface HomeScreenProps {
  onStartQuiz: (mode: QuizMode, sectionId?: string, subsectionId?: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStartQuiz }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <div className="bg-gray-800 p-6 sm:p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-brand-secondary">
        <span>Seleccione un modo de estudio</span> / <span>Kies een studiemodus</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-700 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-center">
            <span>Modo Examen</span> / <span>Examenmodus</span>
          </h3>
          <div className="flex flex-col space-y-3">
            <button
              onClick={() => onStartQuiz(QuizMode.FULL_EXAM)}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded transition duration-300"
            >
              <span>Examen Completo</span> / <span>Volledig Examen</span>
            </button>
            {SECTIONS.map(section => (
               <button
                key={section.id}
                onClick={() => onStartQuiz(QuizMode.EXAM_SECTION, section.id)}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded transition duration-300"
              >
                <span>Examen: {section.name_es}</span> / <span>Examen: {section.name_nl}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-700 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-center">
            <span>Modo Práctica</span> / <span>Oefenmodus</span>
          </h3>
          <div className="space-y-2">
            {SECTIONS.map(section => (
              <div key={section.id} className="rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex justify-between items-center bg-gray-600 hover:bg-gray-500 text-left font-bold p-3 transition duration-300"
                >
                  <span>{section.name_es} / {section.name_nl}</span>
                  <svg className={`w-5 h-5 transition-transform ${expandedSection === section.id ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                {expandedSection === section.id && (
                  <div className="bg-gray-800 p-3">
                    {section.subsections.map(subsection => (
                      <button
                        key={subsection.id}
                        onClick={() => onStartQuiz(QuizMode.PRACTICE_SUBSECTION, section.id, subsection.id)}
                        className="w-full text-left py-2 px-4 rounded hover:bg-gray-700 transition duration-200"
                      >
                       <span>{subsection.name_es}</span> / <span>{subsection.name_nl}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
