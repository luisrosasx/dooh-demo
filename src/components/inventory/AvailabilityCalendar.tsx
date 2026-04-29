'use client';

import { useState } from 'react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DayAvailability } from '@/types/filters';

interface AvailabilityCalendarProps {
  screenId: string;
  availability: DayAvailability[];
  onSelectSlots?: (slots: { date: string; hours: number[] }[]) => void;
}

const hours = Array.from({ length: 18 }, (_, i) => i + 6); // 6am - 11pm

export function AvailabilityCalendar({
  availability,
  onSelectSlots,
}: AvailabilityCalendarProps) {
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { locale: es }));
  const [selectedSlots, setSelectedSlots] = useState<Map<string, Set<number>>>(new Map());

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const getSlotStatus = (date: Date, hour: number): 'available' | 'limited' | 'unavailable' | 'selected' => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayData = availability.find((d) => d.date === dateStr);
    
    if (selectedSlots.get(dateStr)?.has(hour)) {
      return 'selected';
    }
    
    if (!dayData) return 'available'; // Por defecto disponible si no hay datos
    
    const slot = dayData.slots.find((s) => s.hour === hour);
    return slot?.available ? 'available' : 'unavailable';
  };

  const toggleSlot = (date: Date, hour: number) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const newSelected = new Map(selectedSlots);
    
    if (!newSelected.has(dateStr)) {
      newSelected.set(dateStr, new Set());
    }
    
    const daySlots = newSelected.get(dateStr)!;
    
    if (daySlots.has(hour)) {
      daySlots.delete(hour);
      if (daySlots.size === 0) {
        newSelected.delete(dateStr);
      }
    } else {
      daySlots.add(hour);
    }
    
    setSelectedSlots(newSelected);
    
    // Convertir a formato para callback
    if (onSelectSlots) {
      const result = Array.from(newSelected.entries()).map(([date, hours]) => ({
        date,
        hours: Array.from(hours),
      }));
      onSelectSlots(result);
    }
  };

  const slotColors = {
    available: 'bg-available/20 hover:bg-available/40 cursor-pointer',
    limited: 'bg-limited/20 hover:bg-limited/40 cursor-pointer',
    unavailable: 'bg-gray-100 cursor-not-allowed',
    selected: 'bg-accent cursor-pointer',
  };

  const totalSelected = Array.from(selectedSlots.values()).reduce((acc, set) => acc + set.size, 0);

  return (
    <div className="bg-white rounded-2xl border border-border p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium">Disponibilidad</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setWeekStart(addDays(weekStart, -7))}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm min-w-[140px] text-center">
            {format(weekStart, 'd MMM', { locale: es })} - {format(addDays(weekStart, 6), 'd MMM', { locale: es })}
          </span>
          <button
            onClick={() => setWeekStart(addDays(weekStart, 7))}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Leyenda */}
      <div className="flex items-center gap-4 mb-4 text-xs flex-wrap">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-available/40" /> Disponible
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-limited/40" /> Casi lleno
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-gray-200" /> No disponible
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-accent" /> Seleccionado
        </span>
      </div>

      {/* Grid del calendario */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="w-16" />
              {days.map((day) => (
                <th
                  key={day.toISOString()}
                  className={cn(
                    'text-center text-xs font-medium py-2 px-1',
                    isSameDay(day, new Date()) && 'text-accent'
                  )}
                >
                  <div className="capitalize">{format(day, 'EEE', { locale: es })}</div>
                  <div className="text-muted">{format(day, 'd')}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.filter((_, i) => i % 2 === 0).map((hour) => (
              <tr key={hour}>
                <td className="text-xs text-muted pr-2 text-right whitespace-nowrap">
                  {hour}:00
                </td>
                {days.map((day) => {
                  const status = getSlotStatus(day, hour);
                  return (
                    <td key={day.toISOString()} className="p-0.5">
                      <button
                        onClick={() => status !== 'unavailable' && toggleSlot(day, hour)}
                        disabled={status === 'unavailable'}
                        className={cn(
                          'w-full h-6 rounded transition-colors',
                          slotColors[status]
                        )}
                        title={`${format(day, 'd MMM', { locale: es })} ${hour}:00`}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Resumen de selección */}
      {totalSelected > 0 && (
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <p className="text-sm text-muted">
            {totalSelected} horario{totalSelected !== 1 ? 's' : ''} seleccionado{totalSelected !== 1 ? 's' : ''}
          </p>
          <button
            onClick={() => {
              setSelectedSlots(new Map());
              onSelectSlots?.([]);
            }}
            className="text-sm text-accent hover:underline"
          >
            Limpiar selección
          </button>
        </div>
      )}
    </div>
  );
}

