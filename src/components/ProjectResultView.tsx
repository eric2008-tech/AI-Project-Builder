import { useState } from 'react';
import {
  FolderGit2, Code2, Layers, FolderTree,
  BookOpen, Copy, Check, ChevronDown, ChevronRight
} from 'lucide-react';
import type { ProjectResult } from '../utils/aiGenerator';
import CorrectedIdea from './CorrectedIdea';
import { useApp } from '../utils/AppContext';

interface Props {
  result: ProjectResult;
}

function Section({ title, icon, children, defaultOpen = true }: { title: string; icon: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="theme-card border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 text-left hover:opacity-80 transition-colors cursor-pointer"
      >
        <span className="text-blue-400">{icon}</span>
        <span className="text-sm font-semibold theme-text-secondary flex-1">{title}</span>
        {open ? <ChevronDown className="w-4 h-4 theme-text-dim" /> : <ChevronRight className="w-4 h-4 theme-text-dim" />}
      </button>
      {open && <div className="px-4 pb-4 border-t pt-3 theme-border-subtle">{children}</div>}
    </div>
  );
}

function CopyButton({ text, copyLabel, copiedLabel }: { text: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-xs theme-text-muted hover:theme-text theme-card px-3 py-1.5 rounded-lg transition-all cursor-pointer border theme-border-subtle"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? copiedLabel : copyLabel}
    </button>
  );
}

export default function ProjectResultView({ result }: Props) {
  const { t } = useApp();

  return (
    <div className="space-y-4 animate-in">
      <CorrectedIdea corrected={result.correctedIdea} improved={result.improvedIdea} />

      {/* Project Name */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl p-5">
        <div className="flex items-center gap-3 mb-2">
          <FolderGit2 className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold theme-text">{result.projectName}</h2>
        </div>
        <p className="theme-text-muted text-sm leading-relaxed">{result.description}</p>
      </div>

      {/* Features */}
      <Section title={t('project.features')} icon={<Layers className="w-4 h-4" />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {result.features.map((f, i) => (
            <div key={i} className="flex items-start gap-2.5 text-sm theme-text-secondary theme-inner rounded-lg p-3 border">
              <span className="text-blue-400 font-bold text-xs mt-0.5 shrink-0">{String(i + 1).padStart(2, '0')}</span>
              <span>{f}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Technologies */}
      <Section title={t('project.technologies')} icon={<Code2 className="w-4 h-4" />}>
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

      {/* Project Structure */}
      <Section title={t('project.structure')} icon={<FolderTree className="w-4 h-4" />}>
        <div className="relative">
          <div className="absolute top-2 right-2 z-10">
            <CopyButton text={result.structure} copyLabel={t('project.copy')} copiedLabel={t('project.copied')} />
          </div>
          <pre className="theme-code rounded-lg p-4 text-xs font-mono overflow-x-auto leading-relaxed border">
            {result.structure}
          </pre>
        </div>
      </Section>

      {/* README */}
      <Section title={t('project.readme')} icon={<BookOpen className="w-4 h-4" />} defaultOpen={false}>
        <div className="relative">
          <div className="absolute top-2 right-2 z-10">
            <CopyButton text={result.readme} copyLabel={t('project.copy')} copiedLabel={t('project.copied')} />
          </div>
          <pre className="theme-code rounded-lg p-4 text-xs font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap border">
            {result.readme}
          </pre>
        </div>
      </Section>
    </div>
  );
}
