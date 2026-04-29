'use client';

import { Info } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface Pricing {
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
}

interface Schedule {
  startDate: string;
  endDate: string;
}

interface PriceSummaryProps {
  pricing: Pricing;
  schedule: Schedule | null;
}

export function PriceSummary({ pricing, schedule }: PriceSummaryProps) {
  const getDays = () => {
    if (!schedule?.startDate || !schedule?.endDate) return 0;
    const start = new Date(schedule.startDate);
    const end = new Date(schedule.endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  };

  const days = getDays();

  return (
    <div className="card-base p-6">
      <h3 className="font-semibold mb-4">Resumen de precio</h3>

      <div className="space-y-3">
        {/* Subtotal */}
        <div className="flex justify-between text-sm">
          <span className="text-muted">
            Subtotal
            {days > 0 && (
              <span className="text-xs ml-1">({days} días)</span>
            )}
          </span>
          <span>{formatCurrency(pricing.subtotal)}</span>
        </div>

        {/* Comisión */}
        <div className="flex justify-between text-sm">
          <span className="text-muted flex items-center gap-1">
            Comisión plataforma (10%)
            <button className="hover:text-foreground" title="Comisión por uso de la plataforma">
              <Info className="w-3 h-3" />
            </button>
          </span>
          <span>{formatCurrency(pricing.platformFee)}</span>
        </div>

        {/* IVA */}
        <div className="flex justify-between text-sm">
          <span className="text-muted">IVA (16%)</span>
          <span>{formatCurrency(pricing.tax)}</span>
        </div>

        {/* Separador */}
        <div className="border-t border-border my-3" />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="font-semibold text-lg">Total</span>
          <span className="font-bold text-2xl text-accent">
            {formatCurrency(pricing.total)}
          </span>
        </div>

        {/* Info de pago */}
        <p className="text-xs text-muted text-center mt-4">
          Pago único. Sin cargos ocultos.
        </p>
      </div>
    </div>
  );
}

