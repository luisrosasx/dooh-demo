'use client';

import { useState } from 'react';
import { CreditCard, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentMethodsProps {
  selected: 'card' | 'simulated';
  onChange: (method: 'card' | 'simulated') => void;
}

export function PaymentMethods({ selected, onChange }: PaymentMethodsProps) {
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="space-y-3">
      {/* Pago simulado (para demo) */}
      <button
        onClick={() => onChange('simulated')}
        className={cn(
          'w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all text-left',
          selected === 'simulated'
            ? 'border-accent bg-accent-light'
            : 'border-border hover:border-accent/50'
        )}
      >
        <div className={cn(
          'w-12 h-12 rounded-full flex items-center justify-center',
          selected === 'simulated' ? 'bg-accent text-white' : 'bg-gray-100'
        )}>
          <Zap className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="font-medium">Pago simulado (Demo)</p>
          <p className="text-sm text-muted">
            Para fines de demostración. No se realizará ningún cargo.
          </p>
        </div>
        <div className={cn(
          'w-5 h-5 rounded-full border-2 flex items-center justify-center',
          selected === 'simulated' ? 'border-accent' : 'border-border'
        )}>
          {selected === 'simulated' && (
            <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          )}
        </div>
      </button>

      {/* Tarjeta de crédito/débito */}
      <button
        onClick={() => onChange('card')}
        className={cn(
          'w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all text-left',
          selected === 'card'
            ? 'border-accent bg-accent-light'
            : 'border-border hover:border-accent/50'
        )}
      >
        <div className={cn(
          'w-12 h-12 rounded-full flex items-center justify-center',
          selected === 'card' ? 'bg-accent text-white' : 'bg-gray-100'
        )}>
          <CreditCard className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="font-medium">Tarjeta de crédito/débito</p>
          <p className="text-sm text-muted">
            Visa, Mastercard, American Express
          </p>
        </div>
        <div className={cn(
          'w-5 h-5 rounded-full border-2 flex items-center justify-center',
          selected === 'card' ? 'border-accent' : 'border-border'
        )}>
          {selected === 'card' && (
            <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          )}
        </div>
      </button>

      {/* Formulario de tarjeta (si está seleccionado) */}
      {selected === 'card' && (
        <div className="mt-4 p-4 bg-gray-50 rounded-xl space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Número de tarjeta
            </label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardData.number}
              onChange={(e) => setCardData({ ...cardData, number: formatCardNumber(e.target.value) })}
              maxLength={19}
              className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Vencimiento
              </label>
              <input
                type="text"
                placeholder="MM/AA"
                value={cardData.expiry}
                onChange={(e) => setCardData({ ...cardData, expiry: formatExpiry(e.target.value) })}
                maxLength={5}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                CVV
              </label>
              <input
                type="text"
                placeholder="123"
                value={cardData.cvv}
                onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '') })}
                maxLength={4}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Nombre en la tarjeta
            </label>
            <input
              type="text"
              placeholder="JUAN PEREZ"
              value={cardData.name}
              onChange={(e) => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
              className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent uppercase"
            />
          </div>
        </div>
      )}
    </div>
  );
}

