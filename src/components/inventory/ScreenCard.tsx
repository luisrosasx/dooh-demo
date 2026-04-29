'use client';

import Image from 'next/image';
import { MapPin, Users, Plus, Check } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useCampaignStore } from '@/store/campaignStore';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Screen } from '@/types/filters';

interface ScreenCardProps {
  screen: Screen;
  isSelected: boolean;
  onSelect: () => void;
}

const venueEmoji: Record<string, string> = {
  plaza: '🏢',
  gym: '💪',
  oxxo: '🏪',
  transport: '🚇',
  office: '🏛️',
};

const availabilityLabels: Record<string, string> = {
  available: 'Disponible',
  limited: 'Casi lleno',
  unavailable: 'No disponible',
};

export function ScreenCard({ screen, isSelected, onSelect }: ScreenCardProps) {
  const { selectedScreens, addScreen, removeScreen } = useCampaignStore();
  const isInCart = selectedScreens.some((s) => s.id === screen.id);

  const handleCartAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInCart) {
      removeScreen(screen.id);
    } else {
      addScreen({
        id: screen.id,
        name: screen.name,
        photo: screen.photo,
        location: {
          city: screen.location.city,
          address: screen.location.address,
        },
        pricing: {
          basePerDay: screen.pricing.basePerDay,
        },
      });
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      onClick={onSelect}
      className={cn(
        'card-base overflow-hidden cursor-pointer transition-all',
        isSelected && 'ring-2 ring-accent'
      )}
    >
      {/* Imagen */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={screen.photo}
          alt={screen.name}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        
        {/* Badge de disponibilidad */}
        <div className="absolute top-3 left-3">
          <Badge variant={screen.availability}>
            {availabilityLabels[screen.availability]}
          </Badge>
        </div>

        {/* Badge de orientación */}
        <div className="absolute top-3 right-3">
          <span className="bg-black/60 text-white text-xs px-2 py-1 rounded-full">
            {screen.specs.orientation === 'horizontal' ? '⬜' : '⬛'} {screen.specs.resolution}
          </span>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-foreground line-clamp-1">
              {screen.name}
            </h3>
            <p className="text-sm text-muted flex items-center gap-1 mt-1">
              <span>{venueEmoji[screen.venue.type] || '📍'}</span>
              {screen.venue.name}
            </p>
          </div>
        </div>

        {/* Info */}
        <div className="flex items-center gap-4 text-sm text-muted mb-4">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {screen.location.city}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {formatNumber(screen.traffic.daily)}/día
          </span>
        </div>

        {/* Precio y CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            <p className="text-lg font-semibold text-accent">
              {formatCurrency(screen.pricing.basePerDay)}
              <span className="text-sm font-normal text-muted">/día</span>
            </p>
            <p className="text-xs text-muted">
              CPM ~{formatCurrency(screen.pricing.cpm)}
            </p>
          </div>

          <Button
            variant={isInCart ? 'secondary' : 'primary'}
            size="sm"
            onClick={handleCartAction}
            disabled={screen.availability === 'unavailable'}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4" />
                Agregado
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Agregar
              </>
            )}
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

