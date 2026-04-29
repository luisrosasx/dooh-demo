'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Screen } from '@/types/filters';
import { formatCurrency } from '@/lib/utils';

interface MapViewProps {
  screens: Screen[];
  selectedId: string | null;
  onSelectScreen: (id: string) => void;
}

export function MapView({ screens, selectedId, onSelectScreen }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markerMapRef = useRef<Map<string, any>>(new Map());
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const LRef = useRef<any>(null);

  const onSelectScreenRef = useRef(onSelectScreen);
  onSelectScreenRef.current = onSelectScreen;

  // Cargar Leaflet solo en el cliente
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const loadLeaflet = async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet.markercluster');
      
      LRef.current = L;

      if (!mapRef.current || mapInstanceRef.current) return;

      // Inicializar mapa centrado en CDMX
      const map = L.map(mapRef.current).setView([19.4326, -99.1332], 12);

      // Tile layer (estilo limpio de CARTO)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;

      // Cluster group con estilos personalizados
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const markers = (L as any).markerClusterGroup({
        chunkedLoading: true,
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false,
        maxClusterRadius: 50,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        iconCreateFunction: (cluster: any) => {
          const count = cluster.getChildCount();
          let size = 'small';
          if (count > 10) size = 'medium';
          if (count > 25) size = 'large';
          
          return L.divIcon({
            html: `<div class="cluster-marker cluster-${size}"><span>${count}</span></div>`,
            className: 'custom-cluster',
            iconSize: L.point(40, 40),
          });
        },
      });

      markersRef.current = markers;
      map.addLayer(markers);
      setIsLoaded(true);
    };

    loadLeaflet();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Función para crear iconos personalizados
  const createCustomIcon = useCallback((status: 'available' | 'limited' | 'unavailable' | 'selected') => {
    const L = LRef.current;
    if (!L) return null;
    
    const colors = {
      available: '#22C55E',
      limited: '#F59E0B',
      unavailable: '#EF4444',
      selected: '#6366F1',
    };

    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: 32px;
          height: 32px;
          background: ${colors[status]};
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <rect x="3" y="3" width="18" height="14" rx="2" stroke="white" stroke-width="2" fill="none"/>
            <line x1="8" y1="21" x2="16" y2="21" stroke="white" stroke-width="2"/>
            <line x1="12" y1="17" x2="12" y2="21" stroke="white" stroke-width="2"/>
          </svg>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });
  }, []);

  // Actualizar markers cuando cambian las pantallas
  useEffect(() => {
    if (!isLoaded || !markersRef.current || !LRef.current) return;

    const L = LRef.current;

    markersRef.current.clearLayers();
    markerMapRef.current.clear();

    screens.forEach((screen) => {
      const isSelected = selectedId === screen.id;
      const icon = createCustomIcon(isSelected ? 'selected' : screen.availability);
      if (!icon) return;
      
      const marker = L.marker([screen.location.lat, screen.location.lng], { icon });

      // Popup con info básica
      marker.bindPopup(`
        <div style="padding: 8px; min-width: 200px;">
          <strong style="font-size: 14px; display: block; margin-bottom: 4px;">${screen.name}</strong>
          <p style="font-size: 12px; color: #737373; margin: 0 0 8px 0;">${screen.venue.name}</p>
          <p style="font-size: 14px; font-weight: 600; color: #6366F1; margin: 0;">
            ${formatCurrency(screen.pricing.basePerDay)}/día
          </p>
        </div>
      `);

      marker.on('click', () => {
        onSelectScreenRef.current(screen.id);
      });

      markerMapRef.current.set(screen.id, marker);
      markersRef.current?.addLayer(marker);
    });
  }, [screens, selectedId, isLoaded, createCustomIcon]);

  // Centrar mapa en pantalla seleccionada
  useEffect(() => {
    if (!selectedId || !mapInstanceRef.current || !isLoaded) return;

    const screen = screens.find((s) => s.id === selectedId);
    if (screen) {
      mapInstanceRef.current.setView(
        [screen.location.lat, screen.location.lng],
        15,
        { animate: true }
      );

      // Abrir popup del marker seleccionado
      const marker = markerMapRef.current.get(selectedId);
      if (marker) {
        marker.openPopup();
      }
    }
  }, [selectedId, screens, isLoaded]);

  return (
    <div ref={mapRef} className="w-full h-full bg-gray-100">
      {!isLoaded && (
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-muted">Cargando mapa...</span>
        </div>
      )}
    </div>
  );
}

export default MapView;
