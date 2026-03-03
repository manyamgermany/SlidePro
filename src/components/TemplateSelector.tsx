import React from 'react';
import { PresentationTemplate } from '../types';
import { Briefcase, Code, GraduationCap, Sparkles, Target, Users, TrendingUp, Calendar, BookOpen, Rocket } from 'lucide-react';

export const templates: PresentationTemplate[] = [
  {
    id: 'business-pitch',
    name: 'Business Pitch Deck',
    description: 'A persuasive 10-slide deck for investors or stakeholders.',
    icon: 'briefcase',
    settings: {
      useCase: 'pitch',
      audience: 'executive',
      style: 'corporate',
      tone: 'storytelling',
      slideCount: 10,
      visualDensity: 'high'
    },
    prompt: 'Create a 10-slide business pitch deck for a new SaaS startup. Include problem, solution, market size, business model, and team.'
  },
  {
    id: 'tech-overview',
    name: 'Technical Architecture',
    description: 'Deep dive into system design, APIs, and infrastructure.',
    icon: 'code',
    settings: {
      useCase: 'report',
      audience: 'technical',
      style: 'data-heavy',
      tone: 'formal',
      slideCount: 12,
      visualDensity: 'medium'
    },
    prompt: 'Create a technical architecture overview presentation. Cover the frontend, backend, database, and deployment strategy.'
  },
  {
    id: 'training',
    name: 'Training & Onboarding',
    description: 'Educational slides with clear takeaways and examples.',
    icon: 'graduation-cap',
    settings: {
      useCase: 'training',
      audience: 'students',
      style: 'minimal',
      tone: 'informal',
      slideCount: 15,
      visualDensity: 'medium'
    },
    prompt: 'Create a training presentation on cybersecurity best practices for new employees. Include phishing, password management, and device security.'
  },
  {
    id: 'swot-analysis',
    name: 'SWOT Analysis',
    description: 'Strategic planning framework for your organization.',
    icon: 'target',
    settings: {
      useCase: 'report',
      audience: 'executive',
      style: 'corporate',
      tone: 'formal',
      slideCount: 8,
      visualDensity: 'medium'
    },
    prompt: 'Create a SWOT analysis presentation for a retail company expanding into e-commerce. Include Strengths, Weaknesses, Opportunities, and Threats.'
  },
  {
    id: 'project-post-mortem',
    name: 'Project Post-Mortem',
    description: 'Review what went well and what can be improved.',
    icon: 'users',
    settings: {
      useCase: 'report',
      audience: 'technical',
      style: 'minimal',
      tone: 'reporting',
      slideCount: 10,
      visualDensity: 'low'
    },
    prompt: 'Create a project post-mortem presentation for a recent software release. Cover goals, achievements, challenges faced, and lessons learned.'
  },
  {
    id: 'sales-kickoff',
    name: 'Sales Kickoff',
    description: 'Empowering future-ready selling and strategy.',
    icon: 'rocket',
    settings: {
      useCase: 'pitch',
      audience: 'sales',
      style: 'bold',
      tone: 'storytelling',
      slideCount: 12,
      visualDensity: 'high'
    },
    prompt: 'Create a high-energy sales kickoff presentation for the upcoming year. Include last year\'s wins, new product features, sales goals, and strategy.'
  },
  {
    id: 'employee-handbook',
    name: 'Employee Handbook',
    description: 'Guide to workplace success and company policies.',
    icon: 'book-open',
    settings: {
      useCase: 'training',
      audience: 'general',
      style: 'playful',
      tone: 'informal',
      slideCount: 15,
      visualDensity: 'medium'
    },
    prompt: 'Create an employee handbook presentation highlighting company culture, core values, benefits, and workplace policies.'
  },
  {
    id: 'team-meeting',
    name: 'Team Meeting Agenda',
    description: 'Structured agenda for weekly or monthly syncs.',
    icon: 'calendar',
    settings: {
      useCase: 'report',
      audience: 'technical',
      style: 'minimal',
      tone: 'informal',
      slideCount: 5,
      visualDensity: 'low'
    },
    prompt: 'Create a standard team meeting agenda presentation. Include sections for metrics review, project updates, roadblocks, and action items.'
  },
  {
    id: 'qbr',
    name: 'Quarterly Business Review',
    description: 'Review performance metrics and future goals.',
    icon: 'trending-up',
    settings: {
      useCase: 'report',
      audience: 'executive',
      style: 'data-heavy',
      tone: 'reporting',
      slideCount: 14,
      visualDensity: 'medium'
    },
    prompt: 'Create a Quarterly Business Review (QBR) presentation. Include executive summary, financial performance, key initiatives, and next quarter goals.'
  }
];

interface TemplateSelectorProps {
  onSelect: (template: PresentationTemplate) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ onSelect }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'briefcase': return <Briefcase className="w-6 h-6 text-blue-600" />;
      case 'code': return <Code className="w-6 h-6 text-emerald-600" />;
      case 'graduation-cap': return <GraduationCap className="w-6 h-6 text-amber-600" />;
      case 'target': return <Target className="w-6 h-6 text-red-600" />;
      case 'users': return <Users className="w-6 h-6 text-indigo-600" />;
      case 'rocket': return <Rocket className="w-6 h-6 text-orange-600" />;
      case 'book-open': return <BookOpen className="w-6 h-6 text-teal-600" />;
      case 'calendar': return <Calendar className="w-6 h-6 text-purple-600" />;
      case 'trending-up': return <TrendingUp className="w-6 h-6 text-green-600" />;
      default: return <Sparkles className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <div className="w-full max-w-6xl mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
      <h3 className="text-lg font-semibold text-zinc-800 mb-6 text-left drop-shadow-sm">Or start with a template:</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map(t => (
          <div 
            key={t.id}
            onClick={() => onSelect(t)}
            className="glass-panel rounded-xl p-6 text-left hover:border-indigo-400/60 hover:shadow-xl hover:bg-white/50 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-lg bg-white/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm border border-white/60">
              {getIcon(t.icon)}
            </div>
            <h4 className="font-semibold text-zinc-900 mb-2">{t.name}</h4>
            <p className="text-sm text-zinc-700">{t.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
