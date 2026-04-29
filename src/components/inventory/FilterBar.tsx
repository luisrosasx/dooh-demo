'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { FilterState } from '@/types/filters';
import { DateRangePicker } from './DateRangePicker';
import { cn } from '@/lib/utils';
import { microcopy } from '@/lib/microcopy';

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const cities = ['CDMX', 'Monterrey', 'Guadalajara', 'Puebla', 'Querétaro'];
const venueTypes = [
  { id: 'plaza', label: 'Plazas', icon: '🏢' },
  { id: 'gym', label: 'Gimnasios', icon: '💪' },
  { id: 'oxxo', label: 'OXXO', icon: '🏪' },
  { id: 'transport', label: 'Transporte', icon: '🚇' },
  { id: 'office', label: 'Oficinas', icon: '🏛️' },
];
const dayparts = [
  { id: 'morning', label: 'Mañana', time: '6-12h' },
  { id: 'afternoon', label: 'Tarde', time: '12-18h' },
  { id: 'evening', label: 'Noche', time: '18-24h' },
];
const durations = [
  { value: 7, label: '7 días' },
  { value: 14, label: '14 días' },
  { value: 30, label: '30 días' },
];

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleVenueType = (type: string) => {
    const current = filters.venueTypes;
    const updated = current.includes(type)
      ? current.filter((t) => t !== type)
      : [...current, type];
    updateFilter('venueTypes', updated);
  };

  const toggleDaypart = (daypart: string) => {
    const current = filters.dayparts;
    const updated = current.includes(daypart)
      ? current.filter((d) => d !== daypart)
      : [...current, daypart];
    updateFilter('dayparts', updated);
  };

  const activeFiltersCount = [
    filters.city,
    filters.venueTypes.length > 0,
    filters.orientation !== 'all',
    filters.dateRange.start,
    filters.dayparts.length > 0,
  ].filter(Boolean).length;

  const clearFilters = () => {
    onChange({
      ...filters,
      city: null,
      venueTypes: [],
      orientation: 'all',
      dateRange: { start: null, end: null },
      dayparts: [],
    });
  };

  return (
    <div className="bg-white border-b border-border sticky top-[73px] z-10">
      {/* Fila principal de filtros */}
      <div className="container-app py-4">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Búsqueda */}
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Buscar ubicación..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            />
          </div>

          {/* Ciudad */}
          <select
            value={filters.city || ''}
            onChange={(e) => updateFilter('city', e.target.value || null)}
            className="px-4 py-2 border border-border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
          >
            <option value="">{microcopy.filters.allCities}</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          {/* Fechas */}
          <DateRangePicker
            startDate={filters.dateRange.start}
            endDate={filters.dateRange.end}
            onChange={(start, end) =>
              updateFilter('dateRange', { start, end })
            }
          />

          {/* Duración */}
          <div className="flex items-center gap-1 border border-border rounded-xl p-1 bg-white">
            {durations.map((d) => (
              <button
                key={d.value}
                onClick={() => updateFilter('duration', d.value as 7 | 14 | 30)}
                className={cn(
                  'px-3 py-1.5 text-sm rounded-lg transition-colors',
                  filters.duration === d.value
                    ? 'bg-accent text-white'
                    : 'hover:bg-gray-100'
                )}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Toggle disponibles */}
          <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.onlyAvailable}
              onChange={(e) => updateFilter('onlyAvailable', e.target.checked)}
              className="w-4 h-4 rounded border-border text-accent focus:ring-accent cursor-pointer"
            />
            {microcopy.filters.onlyAvailable}
          </label>

          {/* Más filtros */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Filter className="w-4 h-4" />
            {microcopy.filters.moreFilters}
            {activeFiltersCount > 0 && (
              <Badge variant="default" className="ml-1">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>

          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-muted hover:text-foreground flex items-center gap-1 transition-colors"
            >
              <X className="w-3 h-3" />
              {microcopy.filters.clearFilters}
            </button>
          )}
        </div>
      </div>

      {/* Panel expandido de filtros */}
      {isExpanded && (
        <div className="border-t border-border bg-gray-50">
          <div className="container-app py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Tipo de venue */}
              <div>
                <h4 className="text-sm font-medium mb-3">{microcopy.filters.venueType}</h4>
                <div className="flex flex-wrap gap-2">
                  {venueTypes.map((venue) => (
                    <button
                      key={venue.id}
                      onClick={() => toggleVenueType(venue.id)}
                      className={cn(
                        'px-3 py-2 rounded-lg text-sm border transition-colors',
                        filters.venueTypes.includes(venue.id)
                          ? 'bg-accent text-white border-accent'
                          : 'bg-white border-border hover:border-accent'
                      )}
                    >
                      {venue.icon} {venue.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Orientación */}
              <div>
                <h4 className="text-sm font-medium mb-3">{microcopy.filters.orientation}</h4>
                <div className="flex gap-2">
                  {[
                    { value: 'all', label: 'Todas' },
                    { value: 'horizontal', label: '⬜ Horizontal' },
                    { value: 'vertical', label: '⬛ Vertical' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() =>
                        updateFilter('orientation', opt.value as FilterState['orientation'])
                      }
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm border transition-colors',
                        filters.orientation === opt.value
                          ? 'bg-accent text-white border-accent'
                          : 'bg-white border-border hover:border-accent'
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Horarios */}
              <div>
                <h4 className="text-sm font-medium mb-3">{microcopy.filters.preferredHours}</h4>
                <div className="flex gap-2">
                  {dayparts.map((dp) => (
                    <button
                      key={dp.id}
                      onClick={() => toggleDaypart(dp.id)}
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm border transition-colors flex flex-col items-center',
                        filters.dayparts.includes(dp.id)
                          ? 'bg-accent text-white border-accent'
                          : 'bg-white border-border hover:border-accent'
                      )}
                    >
                      <span>{dp.label}</span>
                      <span className="text-xs opacity-70">{dp.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

