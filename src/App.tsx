import { useState, useRef, useCallback } from 'react';
import Header from './components/Header';
import ModeSelector, { type Mode } from './components/ModeSelector';
import IdeaInput from './components/IdeaInput';
import ProjectResultView from './components/ProjectResultView';
import StartupResultView from './components/StartupResultView';
import InnovationResultView from './components/InnovationResultView';
import {
  generateProject,
  generateStartup,
  scoreInnovation,
  type ProjectResult,
  type StartupResult,
  type InnovationResult,
} from './utils/aiGenerator';
import { useApp } from './utils/AppContext';
import { Github, Heart } from 'lucide-react';

type ResultType =
  | { type: 'project'; data: ProjectResult }
  | { type: 'startup'; data: StartupResult }
  | { type: 'innovation'; data: InnovationResult };

export default function App() {
  const [mode, setMode] = useState<Mode>('project');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResultType | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const { theme, t } = useApp();

  const handleGenerate = useCallback(
    async (idea: string) => {
      setIsLoading(true);
      setResult(null);

      await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

      let newResult: ResultType;

      switch (mode) {
        case 'project':
          newResult = { type: 'project', data: generateProject(idea) };
          break;
        case 'startup':
          newResult = { type: 'startup', data: generateStartup(idea) };
          break;
        case 'innovation':
          newResult = { type: 'innovation', data: scoreInnovation(idea) };
          break;
      }

      setResult(newResult);
      setIsLoading(false);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    },
    [mode]
  );

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setResult(null);
  };

  const isDark = theme === 'dark';

  return (
    <div
      className="min-h-screen font-['Inter',sans-serif] transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      {/* Background pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--dot-color) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10">
        <Header />

        <main className="max-w-4xl mx-auto px-4 pb-20">
          {/* Input Section */}
          <div
            className={`
              backdrop-blur-sm border rounded-2xl p-6 space-y-6 shadow-2xl transition-colors duration-300
              ${isDark
                ? 'bg-slate-900/60 border-slate-800/60 shadow-black/20'
                : 'bg-white/70 border-slate-200/80 shadow-slate-300/20'
              }
            `}
          >
            <ModeSelector mode={mode} onModeChange={handleModeChange} />

            <div className="border-t pt-5 theme-border-subtle">
              <IdeaInput onGenerate={handleGenerate} isLoading={isLoading} mode={mode} />
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="mt-8 flex flex-col items-center gap-4 py-12">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-t-blue-500 animate-spin" style={{ borderColor: 'var(--border-primary)', borderTopColor: '#3b82f6' }} />
                <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-transparent border-b-purple-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
              </div>
              <div className="text-center">
                <p className="theme-text-secondary font-medium">{t('loading.title')}</p>
                <p className="theme-text-dim text-sm mt-1">
                  {mode === 'project' && t('loading.project')}
                  {mode === 'startup' && t('loading.startup')}
                  {mode === 'innovation' && t('loading.innovation')}
                </p>
              </div>
            </div>
          )}

          {/* Results */}
          {result && !isLoading && (
            <div ref={resultRef} className="mt-8 space-y-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px flex-1" style={{ background: `linear-gradient(to right, transparent, var(--border-primary), transparent)` }} />
                <span className="text-xs theme-text-dim uppercase tracking-widest font-semibold px-3">{t('results.title')}</span>
                <div className="h-px flex-1" style={{ background: `linear-gradient(to right, transparent, var(--border-primary), transparent)` }} />
              </div>

              {result.type === 'project' && <ProjectResultView result={result.data} />}
              {result.type === 'startup' && <StartupResultView result={result.data} />}
              {result.type === 'innovation' && <InnovationResultView result={result.data} />}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t py-6 text-center theme-border-subtle">
          <div className="flex items-center justify-center gap-2 theme-text-dim text-sm">
            <span>{t('footer.built')}</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            <span>{t('footer.by')}</span>
            <span style={{ color: 'var(--border-primary)' }}>•</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 theme-text-muted hover:opacity-70 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
