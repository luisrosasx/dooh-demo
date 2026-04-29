'use client';

import { ScreenCard } from './ScreenCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { SkeletonCard } from '@/components/ui/SkeletonLoader';
import { MapPin } from 'lucide-react';
import { Screen } from '@/types/filters';
import { microcopy } from '@/lib/microcopy';

interface ScreenListProps {
  screens: Screen[];
  selectedId: string | null;
  onSelectScreen: (id: string) => void;
  onClearFilters?: () => void;
  isLoading?: boolean;
}

export function ScreenList({
  screens,
  selectedId,
  onSelectScreen,
  onClearFilters,
  isLoading,
}: ScreenListProps) {
  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (screens.length === 0) {
    return (
      <EmptyState
        icon={<MapPin className="w-full h-full" />}
        title={microcopy.inventory.noResults}
        description={microcopy.inventory.tryAdjusting}
        action={onClearFilters ? {
          label: 'Limpiar filtros',
          onClick: onClearFilters,
        } : undefined}
      />
    );
  }

  return (
    <div className="p-4">
      {/* Header con conteo */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">
          {microcopy.inventory.screensFound(screens.length)}
        </h2>
        <p className="text-sm text-muted">
          {microcopy.inventory.realtime}
        </p>
      </div>

      {/* Grid de cards */}
      <div className="space-y-4">
        {screens.map((screen) => (
          <ScreenCard
            key={screen.id}
            screen={screen}
            isSelected={selectedId === screen.id}
            onSelect={() => onSelectScreen(screen.id)}
          />
        ))}
      </div>
    </div>
  );
}

