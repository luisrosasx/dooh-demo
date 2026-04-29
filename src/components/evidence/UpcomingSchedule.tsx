'use client';

import { format, addHours } from 'date-fns';
import { es } from 'date-fns/locale';
import { Clock, Monitor } from 'lucide-react';

interface Screen {
  id: string;
  name: string;
}

interface UpcomingScheduleProps {
  schedule: {
    startDate: string;
    endDate: string;
    dayparts: string[];
    frequency: number;
  } | null;
  screens: Screen[];
}

export function UpcomingSchedule({ schedule, screens }: UpcomingScheduleProps) {
  if (!schedule || screens.length === 0) return null;

  const base = new Date(schedule.startDate + 'T08:00:00');
  const upcomingSlots = Array.from({ length: 6 }, (_, i) => {
    const time = addHours(base, i);
    return {
      id: i,
      time,
      screen: screens[i % screens.length],
    };
  });

  return (
    <div className="card-base p-6">
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Clock className="w-4 h-4 text-accent" />
        Próximas reproducciones
      </h3>

      <div className="space-y-3">
        {upcomingSlots.map((slot) => (
          <div
            key={slot.id}
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
          >
            <div className="text-center min-w-[60px]">
              <p className="font-semibold">
                {format(slot.time, 'HH:mm')}
              </p>
              <p className="text-xs text-muted">
                {format(slot.time, 'EEE d', { locale: es })}
              </p>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {slot.screen.name}
              </p>
              <p className="text-xs text-muted flex items-center gap-1">
                <Monitor className="w-3 h-3" />
                15s spot
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted text-center mt-4">
        Basado en tu configuración de {schedule.frequency} spot(s)/hora
      </p>
    </div>
  );
}

