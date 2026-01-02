
import { Section } from '../types';
import { ALL_QUESTIONS } from './questions';

export const SECTIONS: Section[] = [
  {
    id: '1',
    name_es: 'Técnicas de Redundancia',
    name_nl: 'Redundantietechnieken',
    subsections: [
      { id: '1.1', name_es: 'STP', name_nl: 'STP', questions: ALL_QUESTIONS.filter(q => q.subsection === '1.1') },
      { id: '1.2', name_es: 'Link Aggregation', name_nl: 'Link Aggregation', questions: ALL_QUESTIONS.filter(q => q.subsection === '1.2') },
      { id: '1.3', name_es: 'First Hop Redundancy', name_nl: 'First Hop Redundancy', questions: ALL_QUESTIONS.filter(q => q.subsection === '1.3') },
    ],
  },
  {
    id: '2',
    name_es: 'Técnicas de Enrutamiento',
    name_nl: 'Routeringstechnieken',
    subsections: [
      { id: '2.1', name_es: 'OSPF', name_nl: 'OSPF', questions: ALL_QUESTIONS.filter(q => q.subsection === '2.1') },
      { id: '2.2', name_es: 'BGP', name_nl: 'BGP', questions: ALL_QUESTIONS.filter(q => q.subsection === '2.2') },
    ],
  },
  {
    id: '3',
    name_es: 'WAN',
    name_nl: 'WAN',
    subsections: [
        { id: '3.1', name_es: 'Conceptos WAN & Overlay', name_nl: 'WAN & Overlay Concepten', questions: ALL_QUESTIONS.filter(q => q.subsection === '3.1') },
    ],
  },
  {
    id: '4',
    name_es: 'Seguridad',
    name_nl: 'Beveiliging',
    subsections: [
      { id: '4.1', name_es: 'L2 Security', name_nl: 'L2 Security', questions: ALL_QUESTIONS.filter(q => q.subsection === '4.1') },
      { id: '4.2', name_es: 'Endpoint Security & Access Control', name_nl: 'Endpoint Security & Access Control', questions: ALL_QUESTIONS.filter(q => q.subsection === '4.2') },
    ],
  },
  {
    id: '5',
    name_es: 'Optimización',
    name_nl: 'Optimalisatie',
    subsections: [
      { id: '5.1', name_es: 'Network Discovery', name_nl: 'Network Discovery', questions: ALL_QUESTIONS.filter(q => q.subsection === '5.1') },
      { id: '5.2', name_es: 'Port Mirroring', name_nl: 'Port Mirroring', questions: ALL_QUESTIONS.filter(q => q.subsection === '5.2') },
      { id: '5.3', name_es: 'Multicast', name_nl: 'Multicast', questions: ALL_QUESTIONS.filter(q => q.subsection === '5.3') },
    ],
  },
];
