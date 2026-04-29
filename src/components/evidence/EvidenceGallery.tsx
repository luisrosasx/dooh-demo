'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera, Play, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Screen {
  id: string;
  name: string;
  photo: string;
}

interface EvidenceGalleryProps {
  screens: Screen[];
}

export function EvidenceGallery({ screens }: EvidenceGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Usar fotos de pantallas como evidencia mock
  const evidence: { id: string; type: 'photo' | 'video'; url: string; caption: string; timestamp: string }[] = screens.map((screen) => ({
    id: screen.id,
    type: 'photo' as 'photo' | 'video',
    url: screen.photo,
    caption: `Pantalla activa: ${screen.name}`,
    timestamp: new Date().toISOString(),
  }));

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goToPrev = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null && selectedIndex < evidence.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  return (
    <div className="card-base p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold flex items-center gap-2">
          <Camera className="w-4 h-4 text-accent" />
          Evidencia multimedia
        </h2>
        <span className="text-sm text-muted">
          {evidence.length} archivo{evidence.length !== 1 ? 's' : ''}
        </span>
      </div>

      {evidence.length === 0 ? (
        <div className="text-center py-8 text-muted">
          <Camera className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No hay evidencia disponible aún.</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {evidence.map((item, index) => (
            <button
              key={item.id}
              onClick={() => openLightbox(index)}
              className="relative aspect-video rounded-xl overflow-hidden group"
            >
              <Image
                src={item.url}
                alt={item.caption}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                {item.type === 'video' && (
                  <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                    <Play className="w-6 h-6 text-accent ml-1" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white hover:bg-white/20 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>

          {selectedIndex > 0 && (
            <button
              onClick={goToPrev}
              className="absolute left-4 p-2 text-white hover:bg-white/20 rounded-lg"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}

          {selectedIndex < evidence.length - 1 && (
            <button
              onClick={goToNext}
              className="absolute right-4 p-2 text-white hover:bg-white/20 rounded-lg"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}

          <div className="max-w-4xl max-h-[80vh] relative">
            <Image
              src={evidence[selectedIndex].url}
              alt={evidence[selectedIndex].caption}
              width={1200}
              height={675}
              className="object-contain"
            />
            <p className="text-white text-center mt-4">
              {evidence[selectedIndex].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

