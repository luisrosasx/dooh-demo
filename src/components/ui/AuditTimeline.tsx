'use client';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { 
  ShoppingCart, 
  CreditCard, 
  Upload, 
  CheckCircle, 
  Radio,
  Play 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuditEvent {
  id: string;
  timestamp: string;
  type: string;
  description: string;
}

interface AuditTimelineProps {
  events: AuditEvent[];
}

const eventIcons: Record<string, React.ElementType> = {
  order_created: ShoppingCart,
  payment_completed: CreditCard,
  creative_uploaded: Upload,
  creative_approved: CheckCircle,
  campaign_published: Radio,
  play_recorded: Play,
};

const eventColors: Record<string, string> = {
  order_created: 'bg-blue-500',
  payment_completed: 'bg-green-500',
  creative_uploaded: 'bg-purple-500',
  creative_approved: 'bg-green-600',
  campaign_published: 'bg-accent',
  play_recorded: 'bg-orange-500',
};

export function AuditTimeline({ events }: AuditTimelineProps) {
  if (events.length === 0) {
    return (
      <p className="text-sm text-muted text-center py-4">
        No hay eventos registrados aún.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {events.map((event, index) => {
        const Icon = eventIcons[event.type] || CheckCircle;
        const isLast = index === events.length - 1;

        return (
          <div key={event.id} className="flex gap-4">
            {/* Línea y punto */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-white',
                  eventColors[event.type] || 'bg-gray-400'
                )}
              >
                <Icon className="w-4 h-4" />
              </div>
              {!isLast && (
                <div className="w-0.5 h-full bg-border flex-1 my-1" />
              )}
            </div>

            {/* Contenido */}
            <div className="flex-1 pb-4">
              <p className="font-medium">{event.description}</p>
              <p className="text-xs text-muted">
                {format(new Date(event.timestamp), "d MMM yyyy, HH:mm", { locale: es })}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

