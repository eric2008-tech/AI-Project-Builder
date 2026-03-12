import { BarChart3, Zap, TrendingUp } from 'lucide-react';
import type { InnovationResult } from '../utils/aiGenerator';
import CorrectedIdea from './CorrectedIdea';
import { useApp } from '../utils/AppContext';
import type { TranslationKey } from '../utils/i18n';

interface Props {
  result: InnovationResult;
}

function ScoreBar({ label, score, color }: { label: string; score: number; color: string }) {
  const percentage = (score / 10) * 100;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium theme-text-secondary">{label}</span>
        <span className={`text-lg font-bold ${color}`}>{score.toFixed(1)}<span className="text-xs theme-text-dim">/10</span></span>
      </div>
      <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--score-track)' }}>
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${
            score >= 8 ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' :
            score >= 6 ? 'bg-gradient-to-r from-blue-500 to-blue-400' :
            score >= 4 ? 'bg-gradient-to-r from-amber-500 to-amber-400' :
            'bg-gradient-to-r from-red-500 to-red-400'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function ScoreCircle({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 54;
  const progress = (score / 10) * circumference;
  const color = score >= 8 ? '#10b981' : score >= 6 ? '#3b82f6' : score >= 4 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--score-track)" strokeWidth="8" />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          className="transition-all duration-1500 ease-out"
          style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold theme-text">{score.toFixed(1)}</span>
        <span className="text-xs theme-text-muted font-medium">/10</span>
      </div>
    </div>
  );
}

export default function InnovationResultView({ result }: Props) {
  const { t } = useApp();

  const getLevel = (score: number) => {
    if (score >= 8) return { labelKey: 'innovation.exceptional' as TranslationKey, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' };
    if (score >= 6.5) return { labelKey: 'innovation.strong' as TranslationKey, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' };
    if (score >= 5) return { labelKey: 'innovation.promising' as TranslationKey, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' };
    if (score >= 3.5) return { labelKey: 'innovation.moderate' as TranslationKey, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30' };
    return { labelKey: 'innovation.early' as TranslationKey, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' };
  };

  const level = getLevel(result.overallScore);
  const scoreColors = ['text-violet-400', 'text-blue-400', 'text-amber-400', 'text-emerald-400'];

  const criteriaLabels: TranslationKey[] = [
    'innovation.originality',
    'innovation.utility',
    'innovation.impact',
    'innovation.feasibility',
  ];

  return (
    <div className="space-y-4 animate-in">
      <CorrectedIdea corrected={result.correctedIdea} improved={result.improvedIdea} />

      {/* Overall Score */}
      <div className="theme-card border rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4 justify-center">
          <BarChart3 className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold theme-text">{t('innovation.score')}</h3>
        </div>

        <ScoreCircle score={result.overallScore} />

        <div className="flex justify-center mt-4">
          <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${level.bg} ${level.color}`}>
            {t(level.labelKey)} {t('innovation.suffix')}
          </span>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="theme-card border rounded-xl p-5 space-y-5">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-semibold theme-text-secondary uppercase tracking-wider">{t('innovation.breakdown')}</h3>
        </div>

        <div className="space-y-4">
          <ScoreBar label={t('innovation.originality')} score={result.originality} color="text-violet-400" />
          <ScoreBar label={t('innovation.utility')} score={result.utility} color="text-blue-400" />
          <ScoreBar label={t('innovation.impact')} score={result.impact} color="text-amber-400" />
          <ScoreBar label={t('innovation.feasibility')} score={result.feasibility} color="text-emerald-400" />
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {result.breakdown.map((item, i) => (
          <div key={i} className="theme-card border rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm font-semibold ${scoreColors[i]}`}>{t(criteriaLabels[i])}</span>
              <span className="text-lg font-bold theme-text">{item.score.toFixed(1)}</span>
            </div>
            <p className="text-xs theme-text-muted leading-relaxed">{item.explanation}</p>
          </div>
        ))}
      </div>

      {/* Analysis */}
      <div className="theme-card border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-yellow-400" />
          <h3 className="text-sm font-semibold theme-text-secondary uppercase tracking-wider">{t('innovation.analysis')}</h3>
        </div>
        <p className="theme-text-secondary text-sm leading-relaxed">{result.analysis}</p>
      </div>
    </div>
  );
}
