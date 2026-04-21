import { motion } from 'framer-motion';
import { useState } from 'react';
import { Brain, Target, ArrowRight, Lightbulb } from 'lucide-react';
import { GlassCard, SectionHeading } from './shared';

const questionGroups = {
  interests: {
    title: "What excites you most?",
    questions: [
      { id: 'tech', label: "Coding & tech", score: 'PCM' },
      { id: 'creative', label: "Design & art", score: 'Arts' },
      { id: 'people', label: "Helping others", score: 'PCB' },
      { id: 'business', label: "Entrepreneurship", score: 'Commerce' },
      { id: 'science', label: "Biology & research", score: 'PCB' },
    ]
  },
  skills: {
    title: "Your top skills (1-5)",
    questions: [
      { id: 'math', label: "Mathematics", score: 'PCM' },
      { id: 'communication', label: "Speaking", score: 'Arts' },
      { id: 'leadership', label: "Team lead", score: 'Commerce' },
    ]
  }
};

function QuizEngine({ stream, onNavigate }) {
  const [currentGroup, setCurrentGroup] = useState(0);
  const [scores, setScores] = useState({});
  const [step, setStep] = useState('quiz');

  const currentGroupData = Object.values(questionGroups)[currentGroup];
  const progress = ((currentGroup + 1) / Object.keys(questionGroups).length) * 100;

  const handleScore = (id, value) => {
    setScores(prev => ({ ...prev, [id]: value }));
  };

  const nextGroup = () => {
    if (currentGroup < Object.keys(questionGroups).length - 1) {
      setCurrentGroup(currentGroup + 1);
    } else {
      setStep('results');
    }
  };

  const getTopMatch = () => {
    const matches = {};
    Object.entries(scores).forEach(([id, value]) => {
      // Simplified matching
    });
    return 'PCM'; // Demo
  };

  if (step === 'results') {
    const topStream = getTopMatch();
    return (
      <GlassCard className="p-8">
        <SectionHeading 
          eyebrow="Your Match"
          title={`Perfect fit: ${topStream}`}
          description="This quiz analyzed your responses for the best career path."
        />
        <div className="mt-8 text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mx-auto w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 p-6"
          >
            <Target className="h-12 w-12 text-white" />
          </motion.div>
          <button
            onClick={() => onNavigate('roadmap')}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-lg font-bold text-white"
          >
            <ArrowRight className="h-5 w-5" />
            View ${topStream} Roadmap
          </button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6 lg:p-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-AuraPastels-glow to-AuraPastels-teal flex items-center justify-center">
          <Brain className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-slate-500">
            {currentGroupData.title}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-1 bg-slate-200 rounded-full">
              <div className="h-1 bg-gradient-to-r from-AuraPastels-glow to-AuraPastels-teal rounded-full" style={{width: `${progress}%`}} />
            </div>
            <span className="text-xs text-slate-500">{currentGroup + 1}/2</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {currentGroupData.questions.map((q) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-slate-200 bg-white/80 p-5 shadow-sm"
          >
            <label className="flex items-start gap-3">
              <span className="text-sm font-medium text-slate-700 mt-1 flex-1">{q.label}</span>
              <div className="flex gap-1">
                {[1,2,3,4,5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleScore(q.id, val)}
                    className={`w-10 h-10 rounded-lg font-bold transition-all ${
                      scores[q.id] >= val
                        ? 'bg-AuraPastels-glow text-white shadow-glow scale-105'
                        : 'bg-slate-100 text-slate-400 hover:bg-slate-200 hover:scale-105'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </label>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex gap-4">
        {currentGroup > 0 && (
          <button
            onClick={() => setCurrentGroup(currentGroup - 1)}
            className="flex-1 rounded-full py-3 px-6 border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium"
          >
            Previous
          </button>
        )}
        <button
          onClick={nextGroup}
          className="flex-1 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-bold py-3 px-6 rounded-full hover:from-slate-800 hover:shadow-glow transition-all flex items-center justify-center gap-2"
        >
          {currentGroup === 1 ? 'See Your Match →' : 'Next'}
        </button>
      </div>
    </GlassCard>
  );
}

export default QuizEngine;

