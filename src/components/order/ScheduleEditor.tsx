'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, Repeat } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Schedule {
  startDate: string;
  endDate: string;
  dayparts: string[];
  frequency: number;
}

interface ScheduleEditorProps {
  schedule: Schedule | null;
  onChange: (schedule: Schedule) => void;
}

const daypartOptions = [
  { id: 'morning', label: 'Mañana', time: '6:00 - 12:00', emoji: '🌅' },
  { id: 'afternoon', label: 'Tarde', time: '12:00 - 18:00', emoji: '☀️' },
  { id: 'evening', label: 'Noche', time: '18:00 - 24:00', emoji: '🌙' },
];

const frequencyOptions = [
  { value: 1, label: '1 spot/hora' },
  { value: 2, label: '2 spots/hora' },
  { value: 4, label: '4 spots/hora' },
  { value: 6, label: '6 spots/hora' },
];

export function ScheduleEditor({ schedule, onChange }: ScheduleEditorProps) {
  const [localSchedule, setLocalSchedule] = useState<Schedule>(
    schedule || {
      startDate: '',
      endDate: '',
      dayparts: ['morning', 'afternoon', 'evening'],
      frequency: 2,
    }
  );

  // Sincronizar con schedule externo
  useEffect(() => {
    if (schedule) {
      setLocalSchedule(schedule);
    }
  }, [schedule]);

  const updateSchedule = (updates: Partial<Schedule>) => {
    const newSchedule = { ...localSchedule, ...updates };
    setLocalSchedule(newSchedule);
    onChange(newSchedule);
  };

  const toggleDaypart = (daypart: string) => {
    const current = localSchedule.dayparts;
    const updated = current.includes(daypart)
      ? current.filter((d) => d !== daypart)
      : [...current, daypart];
    
    // Al menos un daypart debe estar seleccionado
    if (updated.length > 0) {
      updateSchedule({ dayparts: updated });
    }
  };

  const getDuration = () => {
    if (!localSchedule.startDate || !localSchedule.endDate) return null;
    const start = new Date(localSchedule.startDate);
    const end = new Date(localSchedule.endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return days > 0 ? days : null;
  };

  const duration = getDuration();
  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="space-y-6">
      {/* Fechas */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            <Calendar className="w-4 h-4 inline mr-2" />
            Fecha de inicio
          </label>
          <input
            type="date"
            value={localSchedule.startDate}
            onChange={(e) => updateSchedule({ startDate: e.target.value })}
            min={today}
            className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            <Calendar className="w-4 h-4 inline mr-2" />
            Fecha de fin
          </label>
          <input
            type="date"
            value={localSchedule.endDate}
            onChange={(e) => updateSchedule({ endDate: e.target.value })}
            min={localSchedule.startDate || today}
            className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      {/* Indicador de duración */}
      {duration && duration > 0 && (
        <div className="bg-accent-light rounded-xl p-4 text-center">
          <p className="text-accent font-semibold text-lg">
            {duration} día{duration !== 1 ? 's' : ''} de campaña
          </p>
        </div>
      )}

      {/* Dayparts */}
      <div>
        <label className="block text-sm font-medium mb-3">
          <Clock className="w-4 h-4 inline mr-2" />
          Horarios de reproducción
        </label>
        <div className="grid grid-cols-3 gap-3">
          {daypartOptions.map((dp) => {
            const isSelected = localSchedule.dayparts.includes(dp.id);
            return (
              <button
                key={dp.id}
                onClick={() => toggleDaypart(dp.id)}
                className={cn(
                  'p-4 rounded-xl border-2 text-center transition-all',
                  isSelected
                    ? 'border-accent bg-accent-light'
                    : 'border-border hover:border-accent/50'
                )}
              >
                <span className="text-2xl block mb-2">{dp.emoji}</span>
                <p className="font-medium">{dp.label}</p>
                <p className="text-xs text-muted">{dp.time}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Frecuencia */}
      <div>
        <label className="block text-sm font-medium mb-3">
          <Repeat className="w-4 h-4 inline mr-2" />
          Frecuencia de reproducción
        </label>
        <div className="flex gap-3">
          {frequencyOptions.map((freq) => (
            <button
              key={freq.value}
              onClick={() => updateSchedule({ frequency: freq.value })}
              className={cn(
                'flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all',
                localSchedule.frequency === freq.value
                  ? 'border-accent bg-accent text-white'
                  : 'border-border hover:border-accent/50'
              )}
            >
              {freq.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted mt-2">
          Mayor frecuencia = más impacto visual, pero mayor costo.
        </p>
      </div>
    </div>
  );
}

