import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../utils/AppContext';

interface Props {
  corrected: string;
  improved: string;
}

export default function CorrectedIdea({ corrected, improved }: Props) {
  const { t } = useApp();

  return (
    <div className="theme-card border rounded-xl p-5 space-y-4">
      <h3 className="text-sm font-semibold theme-text-secondary uppercase tracking-wider flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-green-400" />
        {t('corrected.title')}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="theme-inner rounded-lg p-4 border">
          <span className="text-xs font-medium text-green-400 uppercase tracking-wider block mb-2">
            {t('corrected.corrected')}
          </span>
          <p className="theme-text text-sm leading-relaxed">{corrected}</p>
        </div>
        <div className="theme-inner rounded-lg p-4 border">
          <span className="text-xs font-medium text-blue-400 uppercase tracking-wider block mb-2">
            {t('corrected.improved')}
          </span>
          <p className="theme-text-secondary text-sm leading-relaxed">{improved}</p>
        </div>
      </div>
    </div>
  );
}
