'use client';

import { Shield } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface Pricing {
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
}

interface PaymentSummaryProps {
  pricing: Pricing;
}

export function PaymentSummary({ pricing }: PaymentSummaryProps) {
  return (
    <div className="card-base p-6">
      <h3 className="font-semibold mb-4">Total a pagar</h3>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Subtotal</span>
          <span>{formatCurrency(pricing.subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Comisión plataforma</span>
          <span>{formatCurrency(pricing.platformFee)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">IVA</span>
          <span>{formatCurrency(pricing.tax)}</span>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-lg">Total</span>
          <span className="font-bold text-2xl text-accent">
            {formatCurrency(pricing.total)}
          </span>
        </div>
        <p className="text-xs text-muted mt-1">MXN (IVA incluido)</p>
      </div>

      {/* Garantía */}
      <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-start gap-2">
        <Shield className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-green-800">
          Garantía de satisfacción. Si tu campaña no se publica por causas
          nuestras, te devolvemos el 100%.
        </p>
      </div>
    </div>
  );
}

