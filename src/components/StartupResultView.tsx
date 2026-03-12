import { useState } from 'react';
import {
  Rocket, Lightbulb, Users, Code2,
  Briefcase, Layers, ChevronDown, ChevronRight, Compass
} from 'lucide-react';
import type { StartupResult } from '../utils/aiGenerator';
import CorrectedIdea from './CorrectedIdea';
import { useApp } from '../utils/AppContext';

interface Props {
  result: StartupResult;
}

function Section({ title, icon, color = 'text-purple-400', children, defaultOpen = true }: {
  title: string; icon: React.ReactNode; color?: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="theme-card border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 text-left hover:opacity-80 transition-colors cursor-pointer"
      >
        <span className={color}>{icon}</span>
        <span className="text-sm font-semibold theme-text-secondary flex-1">{title}</span>
        {open ? <ChevronDown className="w-4 h-4 theme-text-dim" /> : <ChevronRight className="w-4 h-4 theme-text-dim" />}
      </button>
      {open && <div className="px-4 pb-4 border-t pt-3 theme-border-subtle">{children}</div>}
    </div>
  );
}

export default function StartupResultView({ result }: Props) {
  const { t } = useApp();

  return (
    <div className="space-y-4 animate-in">
      <CorrectedIdea corrected={result.correctedIdea} improved={result.improvedIdea} />

      {/* Startup Name & Description */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-purple-500/20 p-2 rounded-lg">
            <Rocket className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold theme-text">{result.startupName}</h2>
            <span className="text-xs text-purple-400 font-medium uppercase tracking-wider">{t('startup.concept')}</span>
          </div>
        </div>
        <p className="theme-text-muted text-sm leading-relaxed">{result.productDescription}</p>
      </div>

      {/* Mission */}
      <Section title={t('startup.mission')} icon={<Compass className="w-4 h-4" />} color="text-amber-400">
        <p className="theme-text-secondary text-sm leading-relaxed italic">"{result.mission}"</p>
      </Section>

      {/* Solution */}
      <Section title={t('startup.solution')} icon={<Lightbulb className="w-4 h-4" />} color="text-yellow-400">
        <p className="theme-text-secondary text-sm leading-relaxed">{result.solution}</p>
      </Section>

      {/* Features */}
      <Section title={t('startup.features')} icon={<Layers className="w-4 h-4" />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {result.features.map((f, i) => (
            <div key={i} className="flex items-start gap-2.5 text-sm theme-text-secondary theme-inner rounded-lg p-3 border">
              <span className="text-purple-400 shrink-0">◆</span>
              <span>{f}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Target Users */}
      <Section title={t('startup.target')} icon={<Users className="w-4 h-4" />} color="text-cyan-400">
        <div className="flex flex-wrap gap-2">
          {result.targetUsers.map((u, i) => (
            <span
              key={i}
              className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg text-xs font-medium"
            >
              {u}
            </span>
          ))}
        </div>
      </Section>

      {/* Technologies */}
      <Section title={t('startup.technologies')} icon={<Code2 className="w-4 h-4" />} color="text-blue-400">
        <div className="flex flex-wrap gap-2">
          {result.technologies.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </Section>

      {/* Business Model */}
      <Section title={t('startup.business')} icon={<Briefcase className="w-4 h-4" />} color="text-emerald-400">
        <div className="space-y-2">
          {result.businessModel.map((b, i) => (
            <div key={i} className="flex items-center gap-3 text-sm theme-text-secondary theme-inner rounded-lg p-3 border">
              <span className="w-7 h-7 bg-emerald-500/15 text-emerald-400 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                {i + 1}
              </span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
