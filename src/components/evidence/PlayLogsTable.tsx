'use client';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Check, X, AlertTriangle, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PlayLog {
  id: string;
  timestamp: string;
  screenId: string;
  screenName: string;
  duration: number;
  status: 'played' | 'skipped' | 'error';
}

interface PlayLogsTableProps {
  logs: PlayLog[];
}

const statusConfig = {
  played: {
    icon: Check,
    label: 'Reproducido',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  skipped: {
    icon: AlertTriangle,
    label: 'Omitido',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  error: {
    icon: X,
    label: 'Error',
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
};

export function PlayLogsTable({ logs }: PlayLogsTableProps) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-12 text-muted">
        <Monitor className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No hay reproducciones registradas aún.</p>
        <p className="text-sm">
          Activa &quot;Simular reproducciones&quot; para ver los logs en tiempo real.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-medium text-muted">
              Fecha/Hora
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted">
              Pantalla
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted">
              Duración
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted">
              Estado
            </th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, index) => {
            const status = statusConfig[log.status];
            const StatusIcon = status.icon;

            return (
              <tr
                key={log.id}
                className={cn(
                  'border-b border-border transition-colors',
                  index === 0 && 'bg-accent/10 animate-fade-in'
                )}
              >
                <td className="py-3 px-4 text-sm">
                  {format(new Date(log.timestamp), "d MMM, HH:mm:ss", { locale: es })}
                </td>
                <td className="py-3 px-4">
                  <span className="font-medium text-sm">{log.screenName}</span>
                </td>
                <td className="py-3 px-4 text-sm">
                  {log.duration}s
                </td>
                <td className="py-3 px-4">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
                      status.bg,
                      status.color
                    )}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {status.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

