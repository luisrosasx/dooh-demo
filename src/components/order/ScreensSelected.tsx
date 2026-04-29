'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MapPin, Trash2 } from 'lucide-react';
import { useCampaignStore } from '@/store/campaignStore';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface Screen {
  id: string;
  name: string;
  photo: string;
  location: {
    city: string;
    address: string;
  };
  pricing: {
    basePerDay: number;
  };
}

interface ScreensSelectedProps {
  screens: Screen[];
}

export function ScreensSelected({ screens }: ScreensSelectedProps) {
  const router = useRouter();
  const { removeScreen } = useCampaignStore();

  return (
    <div className="space-y-4">
      {screens.map((screen) => (
        <div
          key={screen.id}
          className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
        >
          {/* Imagen */}
          <div className="relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={screen.photo}
              alt={screen.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h4 className="font-medium truncate">{screen.name}</h4>
            <p className="text-sm text-muted flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {screen.location.city} - {screen.location.address}
            </p>
          </div>

          {/* Precio */}
          <div className="text-right">
            <p className="font-semibold text-accent">
              {formatCurrency(screen.pricing.basePerDay)}
            </p>
            <p className="text-xs text-muted">por día</p>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => removeScreen(screen.id)}
              className="p-2 hover:bg-red-100 rounded-lg transition-colors"
              title="Eliminar"
            >
              <Trash2 className="w-4 h-4 text-red-500" />
            </button>
          </div>
        </div>
      ))}

      {/* Agregar más */}
      <Button
        variant="ghost"
        className="w-full border-2 border-dashed border-border"
        onClick={() => router.push('/')}
      >
        + Agregar más pantallas
      </Button>
    </div>
  );
}

