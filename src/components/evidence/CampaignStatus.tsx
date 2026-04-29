'use client';

import { Calendar, Monitor, Radio, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface CampaignStatusProps {
  status: 'scheduled' | 'live' | 'completed';
  schedule: {
    startDate: string;
    endDate: string;
  } | null;
  screensCount: number;
}

const statusConfig = {
  scheduled: {
    label: 'Programada',
    description: 'Tu campaña comenzará pronto',
    icon: Calendar,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    iconBg: 'bg-blue-100',
  },
  live: {
    label: 'En reproducción',
    description: 'Tu campaña está activa en las pantallas',
    icon: Radio,
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    iconBg: 'bg-green-100',
  },
  completed: {
    label: 'Finalizada',
    description: 'Tu campaña ha terminado',
    icon: CheckCircle,
    bgColor: 'bg-gray-50',
    textColor: 'text-gray-700',
    iconBg: 'bg-gray-100',
  },
};

export function CampaignStatus({ status, schedule, screensCount }: CampaignStatusProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={cn('card-base p-6', config.bgColor)}>
      <div className="flex items-center gap-4">
        <div className={cn('p-4 rounded-xl', config.iconBg)}>
          <Icon className={cn('w-8 h-8', config.textColor)} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h2 className={cn('font-semibold text-xl', config.textColor)}>
              {config.label}
            </h2>
            {status === 'live' && (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
              </span>
            )}
          </div>
          <p className="text-muted">{config.description}</p>
        </div>

        {/* Info adicional */}
        <div className="text-right">
          {schedule && (
            <p className="text-sm">
              {format(new Date(schedule.startDate), "d MMM", { locale: es })} -{' '}
              {format(new Date(schedule.endDate), "d MMM yyyy", { locale: es })}
            </p>
          )}
          <p className="text-sm text-muted flex items-center justify-end gap-1">
            <Monitor className="w-4 h-4" />
            {screensCount} pantalla{screensCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </div>
  );
}

