'use client';

import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  format, 
  addMonths, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isAfter, 
  isBefore,
  startOfWeek,
  endOfWeek,
} from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface DateRangePickerProps {
  startDate: string | null;
  endDate: string | null;
  onChange: (start: string | null, end: string | null) => void;
}

export function DateRangePicker({ startDate, endDate, onChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selecting, setSelecting] = useState<'start' | 'end'>('start');
  const ref = useRef<HTMLDivElement>(null);

  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;
  const today = new Date();
  const minDate = today;
  const maxDate = addMonths(today, 3);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDateClick = (date: Date) => {
    if (selecting === 'start') {
      onChange(format(date, 'yyyy-MM-dd'), null);
      setSelecting('end');
    } else {
      if (start && isBefore(date, start)) {
        onChange(format(date, 'yyyy-MM-dd'), null);
        setSelecting('end');
      } else {
        onChange(startDate, format(date, 'yyyy-MM-dd'));
        setSelecting('start');
        setIsOpen(false);
      }
    }
  };

  // Obtener los días del mes con padding para la semana completa
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { locale: es });
  const calendarEnd = endOfWeek(monthEnd, { locale: es });
  
  const days = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const isInRange = (date: Date) => {
    if (!start || !end) return false;
    return isAfter(date, start) && isBefore(date, end);
  };

  const isDisabled = (date: Date) => {
    return isBefore(date, minDate) || isAfter(date, maxDate);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm bg-white hover:border-accent transition-colors"
      >
        <Calendar className="w-4 h-4 text-muted" />
        {start && end ? (
          <span>
            {format(start, 'd MMM', { locale: es })} - {format(end, 'd MMM', { locale: es })}
          </span>
        ) : (
          <span className="text-muted">Seleccionar fechas</span>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-medium border border-border p-4 z-20 w-[320px]">
          {/* Header del calendario */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-medium capitalize">
              {format(currentMonth, 'MMMM yyyy', { locale: es })}
            </span>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Días de la semana */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'].map((day) => (
              <div key={day} className="text-center text-xs text-muted py-1 font-medium">
                {day}
              </div>
            ))}
          </div>

          {/* Días del mes */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day) => {
              const isStart = start && isSameDay(day, start);
              const isEnd = end && isSameDay(day, end);
              const inRange = isInRange(day);
              const disabled = isDisabled(day);
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const isToday = isSameDay(day, today);

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => !disabled && isCurrentMonth && handleDateClick(day)}
                  disabled={disabled || !isCurrentMonth}
                  className={cn(
                    'w-10 h-10 rounded-lg text-sm transition-colors relative',
                    !isCurrentMonth && 'text-gray-300',
                    disabled && 'text-gray-300 cursor-not-allowed',
                    !disabled && isCurrentMonth && 'hover:bg-accent-light',
                    isStart && 'bg-accent text-white hover:bg-accent',
                    isEnd && 'bg-accent text-white hover:bg-accent',
                    inRange && 'bg-accent-light',
                    isToday && !isStart && !isEnd && 'ring-1 ring-accent'
                  )}
                >
                  {format(day, 'd')}
                </button>
              );
            })}
          </div>

          {/* Indicador de selección */}
          <div className="mt-4 pt-4 border-t border-border text-sm text-muted text-center">
            {selecting === 'start'
              ? 'Selecciona fecha de inicio'
              : 'Selecciona fecha de fin'}
          </div>
        </div>
      )}
    </div>
  );
}

