'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { FilterBar, ScreenList } from '@/components/inventory';
import { CartSidebar, Stepper } from '@/components/ui';
import { FilterState, defaultFilters, Screen } from '@/types/filters';
import { filterScreens } from '@/lib/filters';
import screensData from '@/data/screens.json';

// Dynamic import del mapa para evitar problemas de SSR con Leaflet
const MapView = dynamic(
  () => import('@/components/inventory/MapView').then((mod) => mod.MapView),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-gray-100 animate-pulse flex items-center justify-center">
        <span className="text-muted">Cargando mapa...</span>
      </div>
    ),
  }
);

export default function InventoryPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [selectedScreenId, setSelectedScreenId] = useState<string | null>(null);

  // Castear los datos del JSON al tipo Screen
  const screens = screensData.screens as Screen[];

  // Filtrar pantallas según criterios
  const filteredScreens = filterScreens(screens, filters);

  const handleClearFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Stepper de navegación */}
      <Stepper 
        currentStep={1} 
        completedSteps={[]} 
        requiresAction={[]} 
      />

      {/* Barra de filtros */}
      <FilterBar filters={filters} onChange={setFilters} />

      {/* Contenido principal: Mapa + Lista + Sidebar */}
      <div className="flex">
        {/* Columna izquierda: Mapa */}
        <div className="flex-1 h-[calc(100vh-140px)] sticky top-[140px]">
          <MapView
            screens={filteredScreens}
            selectedId={selectedScreenId}
            onSelectScreen={setSelectedScreenId}
          />
        </div>

        {/* Columna central: Lista de pantallas */}
        <div className="w-[480px] border-l border-border overflow-auto h-[calc(100vh-140px)]">
          <ScreenList
            screens={filteredScreens}
            selectedId={selectedScreenId}
            onSelectScreen={setSelectedScreenId}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Sidebar: Carrito */}
        <CartSidebar />
      </div>
    </div>
  );
}
