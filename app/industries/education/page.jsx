import IndustryPageContent from '../../../components/services/IndustryPageContent';

export const metadata = {
  title: 'Education & EdTech Software Development | Emperor Smart Solutions',
  description: 'Enterprise EdTech software solutions, LMS Learning Management Systems, virtual classrooms, and AI-driven adaptive learning platforms.',
};

const EDUCATION_SERVICES = [
  {
    icon: 'GraduationCap',
    title: 'Custom Learning Management Systems (LMS)',
    subtitle: 'SCORM & LTI Compliant Platforms',
    description: 'Construct enterprise LMS portals featuring course creation tools, automated grading pipelines, and SCORM/LTI standard support.'
  },
  {
    icon: 'Zap',
    title: 'Interactive Virtual Classrooms',
    subtitle: 'WebRTC Live Video & Whiteboards',
    description: 'Build real-time interactive video classrooms with digital whiteboards, breakout rooms, live polling, and chat streams.'
  },
  {
    icon: 'Database',
    title: 'AI Adaptive Learning & Student Analytics',
    subtitle: 'Personalized Study Pathways',
    description: 'Utilize machine learning algorithms to assess student progress and dynamically generate custom study recommendations.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Online Examination & AI Proctoring',
    subtitle: 'Automated Test Integrity',
    description: 'Deploy secure online assessment tools with AI webcam proctoring, browser lockdown features, and automated scoring.'
  },
  {
    icon: 'Server',
    title: 'School & University ERP Systems',
    subtitle: 'Campus Administration Software',
    description: 'Centralize admissions, tuition fee billing, student transcripts, attendance tracking, and parent communication portals.'
  },
  {
    icon: 'RefreshCw',
    title: 'Gamified Mobile Learning Apps',
    subtitle: 'iOS & Android Micro-Learning',
    description: 'Develop engaging mobile learning apps featuring bite-sized lessons, quizzes, badges, and progress leaderboards.'
  }
];

const EDUCATION_FAQS = [
  {
    question: 'What standards do your LMS systems support for course content integration?',
    answer: 'Our LMS platforms support SCORM 1.2 / 2004, xAPI (Experience API / Tin Can), and LTI (Learning Tools Interoperability) for seamless third-party content publishing.'
  },
  {
    question: 'Can your virtual classroom tools scale for thousands of concurrent students?',
    answer: 'Yes, we leverage WebRTC media servers (Kurento, LiveKit) with selective forwarding unit (SFU) architecture to handle thousands of live video streams smoothly.'
  }
];

export default function EducationPage() {
  return (
    <IndustryPageContent 
      industryKey="education"
      industryTitle="Education & EdTech"
      eyebrowBadge="EDTECH & LEARNING SOLUTIONS"
      heroSpan1="Transformative "
      heroSpan2="Education & EdTech Platforms"
      heroDescription="Develop enterprise LMS solutions, WebRTC virtual classrooms, AI adaptive learning engines, and secure online examination proctoring systems."
      services={EDUCATION_SERVICES}
      faqs={EDUCATION_FAQS}
    />
  );
}
