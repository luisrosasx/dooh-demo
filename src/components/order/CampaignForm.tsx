'use client';

import { Target, Megaphone, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CampaignFormProps {
  name: string;
  objective: 'branding' | 'promo' | 'event' | null;
  onNameChange: (name: string) => void;
  onObjectiveChange: (objective: 'branding' | 'promo' | 'event') => void;
}

const objectives = [
  {
    id: 'branding',
    label: 'Branding',
    description: 'Aumentar reconocimiento de marca',
    icon: Target,
  },
  {
    id: 'promo',
    label: 'Promoción',
    description: 'Impulsar ventas o conversiones',
    icon: Megaphone,
  },
  {
    id: 'event',
    label: 'Evento',
    description: 'Promocionar un evento específico',
    icon: Calendar,
  },
] as const;

export function CampaignForm({
  name,
  objective,
  onNameChange,
  onObjectiveChange,
}: CampaignFormProps) {
  return (
    <div className="space-y-6">
      {/* Nombre de campaña */}
      <div>
        <label htmlFor="campaign-name" className="block text-sm font-medium mb-2">
          Nombre de la campaña
        </label>
        <input
          id="campaign-name"
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Ej: Lanzamiento Producto Verano 2024"
          className="w-full px-4 py-3 border border-border rounded-xl text-body focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
      </div>

      {/* Objetivo */}
      <div>
        <label className="block text-sm font-medium mb-3">
          Objetivo principal
        </label>
        <div className="grid grid-cols-3 gap-4">
          {objectives.map((obj) => {
            const Icon = obj.icon;
            const isSelected = objective === obj.id;

            return (
              <button
                key={obj.id}
                onClick={() => onObjectiveChange(obj.id)}
                className={cn(
                  'p-4 rounded-xl border-2 text-left transition-all',
                  isSelected
                    ? 'border-accent bg-accent-light'
                    : 'border-border hover:border-accent/50'
                )}
              >
                <Icon
                  className={cn(
                    'w-6 h-6 mb-3',
                    isSelected ? 'text-accent' : 'text-muted'
                  )}
                />
                <p className="font-medium">{obj.label}</p>
                <p className="text-xs text-muted mt-1">{obj.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

