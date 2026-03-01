import {
  BookOpen,
  ClipboardCheck,
  MessageCircleQuestion,
  BookMarked,
  Handshake,
  Microscope,
  FlaskConical,
  ChartLine,
} from 'lucide-react';

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Features', href: '#features' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Director', href: '#director' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const courses = [
  {
    title: 'Group 1, 2, 3, 4 Coaching',
    description:
      'Comprehensive APPSC/TSPSC preparation with concept clarity, exam strategy, and targeted practice sessions.',
  },
  {
    title: 'Police SI & Constable Coaching',
    description:
      'Structured batches for written exams with aptitude drills, current affairs focus, and performance tracking.',
  },
  {
    title: 'SSC & RRB Coaching',
    description:
      'Exam-oriented modules, high-quality materials, and full-length mock tests for SSC and Railway recruitment exams.',
  },
  {
    title: 'DSC Coaching',
    description:
      'Focused coaching for DSC aspirants through expert classes, practical examples, and regular assessments.',
  },
];

export const subjects = [
  { name: 'Biology', icon: Microscope },
  { name: 'Chemistry', icon: FlaskConical },
  { name: 'Economics', icon: ChartLine },
];

export const features = [
  {
    title: 'Library Access',
    description: 'Calm and focused learning space with curated books and reference materials.',
    icon: BookOpen,
  },
  {
    title: 'Mock Tests',
    description: 'Frequent model exams to simulate real test conditions and improve confidence.',
    icon: ClipboardCheck,
  },
  {
    title: 'Doubt Sessions',
    description: 'Daily doubt-clearing support to strengthen weak topics quickly.',
    icon: MessageCircleQuestion,
  },
  {
    title: 'Study Materials',
    description: 'Structured notes, topic sheets, and revision modules designed for scoring.',
    icon: BookMarked,
  },
  {
    title: 'Career Counseling',
    description: 'Personalized guidance to choose the right exam path and career strategy.',
    icon: Handshake,
  },
];

export const testimonials = [
  {
    quote: 'Top class education for competitive exams',
    name: 'Rajesh',
  },
  {
    quote: '100% job guidance',
    name: 'Tarun',
  },
  {
    quote: 'Best institution for groups',
    name: 'Bangaram',
  },
];

export const faqs = [
  {
    question: 'Where is Perfect Academy located?',
    answer:
      'Near Image Hospital Lane, Opp KVB Bank, Ameerpet side at Yella Reddy Guda, Hyderabad.',
  },
  {
    question: 'What are your timings?',
    answer: 'Monday to Saturday: 10:00 AM - 5:00 PM. Sunday: Closed.',
  },
  {
    question: 'Which exams do you provide coaching for?',
    answer:
      'We provide coaching for Group 1, 2, 3, 4, Police SI & Constable, SSC, RRB, and DSC exams.',
  },
];
