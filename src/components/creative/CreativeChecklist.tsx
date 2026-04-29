'use client';

import { Check, X, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CreativeFile {
  duration: number;
  resolution: string;
  size: number;
  hasAudio: boolean;
}

interface CreativeChecklistProps {
  creative: CreativeFile;
}

interface CheckItem {
  id: string;
  label: string;
  check: (creative: CreativeFile) => 'pass' | 'fail' | 'warning';
  message: (creative: CreativeFile) => string;
}

const checks: CheckItem[] = [
  {
    id: 'duration',
    label: 'Duración',
    check: (c) => {
      if (c.duration === 10 || c.duration === 15) return 'pass';
      if (c.duration > 15 && c.duration <= 20) return 'warning';
      return 'fail';
    },
    message: (c) => `${c.duration}s ${c.duration === 10 || c.duration === 15 ? '✓' : '(recomendado: 10s o 15s)'}`,
  },
  {
    id: 'resolution',
    label: 'Resolución',
    check: (c) => {
      const validResolutions = ['1920x1080', '1080x1920', '1080x1080'];
      return validResolutions.includes(c.resolution) ? 'pass' : 'warning';
    },
    message: (c) => c.resolution,
  },
  {
    id: 'size',
    label: 'Peso del archivo',
    check: (c) => {
      const sizeMB = c.size / (1024 * 1024);
      if (sizeMB <= 30) return 'pass';
      if (sizeMB <= 50) return 'warning';
      return 'fail';
    },
    message: (c) => {
      const sizeMB = (c.size / (1024 * 1024)).toFixed(1);
      return `${sizeMB} MB`;
    },
  },
  {
    id: 'audio',
    label: 'Audio',
    check: (c) => (c.hasAudio ? 'warning' : 'pass'),
    message: (c) =>
      c.hasAudio
        ? 'Contiene audio (la mayoría de pantallas lo silencian)'
        : 'Sin audio ✓',
  },
];

export function CreativeChecklist({ creative }: CreativeChecklistProps) {
  const allPassed = checks.every((c) => c.check(creative) === 'pass');

  return (
    <div className="card-base p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Validación automática</h3>
        {allPassed && (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
            Todo correcto
          </span>
        )}
      </div>

      <div className="space-y-3">
        {checks.map((check) => {
          const status = check.check(creative);
          const message = check.message(creative);

          return (
            <div
              key={check.id}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl',
                status === 'pass' && 'bg-green-50',
                status === 'warning' && 'bg-yellow-50',
                status === 'fail' && 'bg-red-50'
              )}
            >
              <div
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center',
                  status === 'pass' && 'bg-green-500 text-white',
                  status === 'warning' && 'bg-yellow-500 text-white',
                  status === 'fail' && 'bg-red-500 text-white'
                )}
              >
                {status === 'pass' && <Check className="w-4 h-4" />}
                {status === 'warning' && <AlertTriangle className="w-4 h-4" />}
                {status === 'fail' && <X className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{check.label}</p>
                <p
                  className={cn(
                    'text-xs',
                    status === 'pass' && 'text-green-700',
                    status === 'warning' && 'text-yellow-700',
                    status === 'fail' && 'text-red-700'
                  )}
                >
                  {message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

