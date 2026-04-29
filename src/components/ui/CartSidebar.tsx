'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCampaignStore } from '@/store/campaignStore';
import { formatCurrency } from '@/lib/utils';
import { MapPin, Calendar, Clock, X, ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export function CartSidebar() {
  const router = useRouter();
  const { selectedScreens, schedule, removeScreen, pricing } = useCampaignStore();

  if (selectedScreens.length === 0) {
    return (
      <aside className="w-[var(--sidebar-width)] bg-white border-l border-border p-6 sticky top-[73px] h-[calc(100vh-73px)] overflow-auto">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="w-16 h-16 rounded-full bg-accent-light flex items-center justify-center mb-4">
            <ShoppingCart className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-title font-semibold mb-2">Tu carrito está vacío</h3>
          <p className="text-muted text-sm">
            Selecciona pantallas del inventario para comenzar a crear tu campaña.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-[var(--sidebar-width)] bg-white border-l border-border p-6 sticky top-[73px] h-[calc(100vh-73px)] overflow-auto">
      <h2 className="text-title font-semibold mb-6">Resumen de campaña</h2>

      {/* Pantallas seleccionadas */}
      <div className="space-y-3 mb-6">
        <h3 className="text-sm font-medium text-muted uppercase tracking-wide">
          Pantallas ({selectedScreens.length})
        </h3>
        {selectedScreens.map((screen) => (
          <div
            key={screen.id}
            className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl"
          >
            <Image
              src={screen.photo}
              alt={screen.name}
              width={48}
              height={48}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{screen.name}</p>
              <p className="text-xs text-muted flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {screen.location.city}
              </p>
            </div>
            <button
              onClick={() => removeScreen(screen.id)}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-muted" />
            </button>
          </div>
        ))}
      </div>

      {/* Schedule */}
      {schedule && (
        <div className="space-y-3 mb-6 pb-6 border-b border-border">
          <h3 className="text-sm font-medium text-muted uppercase tracking-wide">
            Horarios
          </h3>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-accent" />
            <span>
              {schedule.startDate} - {schedule.endDate}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-accent" />
            <span>{schedule.dayparts.join(', ')}</span>
          </div>
        </div>
      )}

      {/* Precios */}
      <div className="space-y-3 mb-6">
        {!schedule && (
          <p className="text-xs text-accent bg-accent/10 px-3 py-2 rounded-lg">
            Estimado para 7 días. Ajusta fechas en la cotización.
          </p>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-muted">Subtotal {!schedule && '(est.)'}</span>
          <span>{formatCurrency(pricing.subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Comisión plataforma</span>
          <span>{formatCurrency(pricing.platformFee)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">IVA (16%)</span>
          <span>{formatCurrency(pricing.tax)}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold pt-3 border-t border-border">
          <span>Total</span>
          <span className="text-accent">{formatCurrency(pricing.total)}</span>
        </div>
      </div>

      {/* CTA */}
      <Button 
        className="w-full" 
        size="lg"
        onClick={() => router.push('/orden')}
        rightIcon={<ArrowRight className="w-4 h-4" />}
      >
        Continuar
      </Button>
    </aside>
  );
}

