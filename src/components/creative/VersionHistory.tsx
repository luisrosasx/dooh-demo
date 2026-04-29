'use client';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { FileVideo, Check, X, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CreativeVersion {
  version: number;
  file: {
    name: string;
  };
  status: 'pending' | 'changes_requested' | 'approved';
  reviewComments?: string;
  uploadedAt: string;
}

interface VersionHistoryProps {
  versions: CreativeVersion[];
}

const statusIcons = {
  pending: Clock,
  changes_requested: X,
  approved: Check,
};

const statusLabels = {
  pending: 'En revisión',
  changes_requested: 'Rechazado',
  approved: 'Aprobado',
};

export function VersionHistory({ versions }: VersionHistoryProps) {
  // Ordenar por versión descendente
  const sortedVersions = [...versions].sort((a, b) => b.version - a.version);

  return (
    <div className="card-base p-6">
      <h3 className="font-semibold mb-4">Historial de versiones</h3>

      <div className="space-y-3">
        {sortedVersions.map((v, index) => {
          const StatusIcon = statusIcons[v.status];
          const isLatest = index === 0;

          return (
            <div
              key={v.version}
              className={cn(
                'flex items-center gap-4 p-4 rounded-xl',
                isLatest ? 'bg-accent/10 border-2 border-accent/20' : 'bg-gray-50'
              )}
            >
              {/* Icono */}
              <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
                <FileVideo className="w-5 h-5 text-muted" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium">V{v.version}</span>
                  {isLatest && (
                    <span className="text-xs bg-accent text-white px-2 py-0.5 rounded-full">
                      Actual
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted truncate">{v.file.name}</p>
                <p className="text-xs text-muted">
                  {format(new Date(v.uploadedAt), "d MMM yyyy, HH:mm", { locale: es })}
                </p>
              </div>

              {/* Estado */}
              <div
                className={cn(
                  'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
                  v.status === 'approved' && 'bg-green-100 text-green-700',
                  v.status === 'changes_requested' && 'bg-red-100 text-red-700',
                  v.status === 'pending' && 'bg-yellow-100 text-yellow-700'
                )}
              >
                <StatusIcon className="w-3 h-3" />
                {statusLabels[v.status]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

