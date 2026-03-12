import { FolderGit2, Rocket, BarChart3 } from 'lucide-react';
import { useApp } from '../utils/AppContext';
import type { TranslationKey } from '../utils/i18n';

export type Mode = 'project' | 'startup' | 'innovation';

interface ModeSelectorProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

const modes: {
  id: Mode;
  labelKey: TranslationKey;
  descKey: TranslationKey;
  icon: React.ReactNode;
  color: string;
  activeColor: string;
  glowColor: string;
}[] = [
  {
    id: 'project',
    labelKey: 'mode.project.label',
    descKey: 'mode.project.desc',
    icon: <FolderGit2 className="w-5 h-5" />,
    color: 'text-blue-400',
    activeColor: 'from-blue-500/20 to-blue-600/10 border-blue-500/50 shadow-blue-500/10',
    glowColor: 'bg-blue-500',
  },
  {
    id: 'startup',
    labelKey: 'mode.startup.label',
    descKey: 'mode.startup.desc',
    icon: <Rocket className="w-5 h-5" />,
    color: 'text-purple-400',
    activeColor: 'from-purple-500/20 to-purple-600/10 border-purple-500/50 shadow-purple-500/10',
    glowColor: 'bg-purple-500',
  },
  {
    id: 'innovation',
    labelKey: 'mode.innovation.label',
    descKey: 'mode.innovation.desc',
    icon: <BarChart3 className="w-5 h-5" />,
    color: 'text-emerald-400',
    activeColor: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/50 shadow-emerald-500/10',
    glowColor: 'bg-emerald-500',
  },
];

export default function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  const { t, theme } = useApp();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {modes.map((m) => {
        const isActive = mode === m.id;
        return (
          <button
            key={m.id}
            onClick={() => onModeChange(m.id)}
            className={`
              relative group p-4 rounded-xl border transition-all duration-300 text-left cursor-pointer
              ${isActive
                ? `bg-gradient-to-br ${m.activeColor} border-opacity-100 shadow-lg`
                : theme === 'dark'
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800'
                  : 'bg-white/60 border-slate-300/60 hover:border-slate-400 hover:bg-white/80'
              }
            `}
          >
            {isActive && (
              <div className={`absolute top-2 right-2 w-2 h-2 ${m.glowColor} rounded-full animate-pulse`} />
            )}
            <div className={`flex items-center gap-2.5 mb-1.5 ${isActive ? m.color : 'theme-text-muted group-hover:theme-text-secondary'} transition-colors`}>
              {m.icon}
              <span className="font-semibold text-sm">{t(m.labelKey)}</span>
            </div>
            <p className="text-xs theme-text-dim">{t(m.descKey)}</p>
          </button>
        );
      })}
    </div>
  );
}
