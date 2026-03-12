import { useState } from 'react';
import { Wand2, Lightbulb, Loader2 } from 'lucide-react';
import type { Mode } from './ModeSelector';
import { useApp } from '../utils/AppContext';
import type { TranslationKey } from '../utils/i18n';

interface IdeaInputProps {
  onGenerate: (idea: string) => void;
  isLoading: boolean;
  mode: Mode;
}

const placeholderKeys: Record<Mode, TranslationKey> = {
  project: 'input.placeholder.project',
  startup: 'input.placeholder.startup',
  innovation: 'input.placeholder.innovation',
};

const exampleKeys: Record<Mode, TranslationKey[]> = {
  project: [
    'examples.project.1',
    'examples.project.2',
    'examples.project.3',
    'examples.project.4',
  ],
  startup: [
    'examples.startup.1',
    'examples.startup.2',
    'examples.startup.3',
    'examples.startup.4',
  ],
  innovation: [
    'examples.innovation.1',
    'examples.innovation.2',
    'examples.innovation.3',
    'examples.innovation.4',
  ],
};

export default function IdeaInput({ onGenerate, isLoading, mode }: IdeaInputProps) {
  const [idea, setIdea] = useState('');
  const { t } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idea.trim() && !isLoading) {
      onGenerate(idea.trim());
    }
  };

  const handleExampleClick = (example: string) => {
    setIdea(example);
  };

  const modeColors: Record<Mode, string> = {
    project: 'from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 shadow-blue-500/25',
    startup: 'from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 shadow-purple-500/25',
    innovation: 'from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 shadow-emerald-500/25',
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <div className="absolute top-3.5 left-4 theme-text-dim">
          <Lightbulb className="w-5 h-5" />
        </div>
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder={t(placeholderKeys[mode])}
          rows={3}
          className="w-full theme-input rounded-xl pl-12 pr-4 py-3.5 placeholder-[var(--text-dim)] focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50 resize-none transition-all text-sm leading-relaxed border"
        />
      </div>

      {/* Example ideas */}
      <div className="flex flex-wrap gap-2">
        <span className="text-xs theme-text-dim py-1">{t('input.try')}</span>
        {exampleKeys[mode].map((key, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleExampleClick(t(key))}
            className="text-xs px-3 py-1.5 theme-chip rounded-full border transition-all cursor-pointer"
          >
            {t(key)}
          </button>
        ))}
      </div>

      <button
        type="submit"
        disabled={!idea.trim() || isLoading}
        className={`
          w-full py-3.5 rounded-xl font-semibold text-white text-sm
          bg-gradient-to-r ${modeColors[mode]}
          shadow-lg transition-all duration-300
          disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none
          flex items-center justify-center gap-2.5 cursor-pointer
        `}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{t('input.generating')}</span>
          </>
        ) : (
          <>
            <Wand2 className="w-5 h-5" />
            <span>{t('input.generate')}</span>
          </>
        )}
      </button>
    </form>
  );
}
