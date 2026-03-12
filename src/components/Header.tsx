import { Sparkles, Cpu, Sun, Moon, Globe } from 'lucide-react';
import { useApp } from '../utils/AppContext';

export default function Header() {
  const { theme, toggleTheme, lang, toggleLang, t } = useApp();

  return (
    <header className="relative text-center pt-8 pb-8 px-4">
      {/* Top bar with toggles */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
        {/* Language toggle */}
        <button
          onClick={toggleLang}
          className="toggle-btn"
          title={lang === 'en' ? 'Passer en français' : 'Switch to English'}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{lang === 'en' ? 'FR' : 'EN'}</span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="toggle-btn"
          title={theme === 'dark' ? t('theme.light') : t('theme.dark')}
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span>{t('theme.light')}</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span>{t('theme.dark')}</span>
            </>
          )}
        </button>
      </div>

      {/* Decorative background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] transition-colors duration-500"
          style={{ backgroundColor: theme === 'dark' ? 'rgba(59,130,246,0.1)' : 'rgba(59,130,246,0.07)' }}
        />
        <div
          className="absolute top-10 left-1/3 w-[200px] h-[200px] rounded-full blur-[80px] transition-colors duration-500"
          style={{ backgroundColor: theme === 'dark' ? 'rgba(139,92,246,0.08)' : 'rgba(139,92,246,0.05)' }}
        />
        <div
          className="absolute top-10 right-1/3 w-[200px] h-[200px] rounded-full blur-[80px] transition-colors duration-500"
          style={{ backgroundColor: theme === 'dark' ? 'rgba(6,182,212,0.08)' : 'rgba(6,182,212,0.05)' }}
        />
      </div>

      <div className="relative z-10 pt-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/30 rounded-xl blur-lg animate-pulse" />
            <div className="relative bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-xl shadow-lg shadow-blue-500/25">
              <Cpu className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 bg-clip-text text-transparent tracking-tight">
            {t('header.title')}
          </h1>
          <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
        </div>

        <p className="text-lg md:text-xl theme-text-muted max-w-2xl mx-auto leading-relaxed">
          {t('header.subtitle.turn')}{' '}
          <span className="text-blue-400 font-medium">{t('header.subtitle.project')}</span>,{' '}
          <span className="text-purple-400 font-medium">{t('header.subtitle.startup')}</span>
          {t('header.subtitle.or')}{' '}
          <span className="text-emerald-400 font-medium">{t('header.subtitle.innovation')}</span>{' '}
          {t('header.subtitle.using')}
        </p>

        <div className="flex items-center justify-center gap-6 mt-6 text-sm theme-text-dim">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            {t('header.badge.ai')}
          </span>
          <span className="hidden sm:inline" style={{ color: 'var(--border-primary)' }}>|</span>
          <span>{t('header.badge.modes')}</span>
          <span className="hidden sm:inline" style={{ color: 'var(--border-primary)' }}>|</span>
          <span>{t('header.badge.instant')}</span>
        </div>
      </div>
    </header>
  );
}
