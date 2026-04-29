'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, AlertCircle, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { resetDemo } from '@/lib/resetDemo';
import { useCampaignStore } from '@/store/campaignStore';

type StepStatus = 'pending' | 'current' | 'completed' | 'requires_action';

interface Step {
  id: number;
  name: string;
  href: string;
  status: StepStatus;
}

interface StepperProps {
  currentStep: number;
  completedSteps: number[];
  requiresAction?: number[];
}

const steps: Omit<Step, 'status'>[] = [
  { id: 1, name: 'Inventario', href: '/' },
  { id: 2, name: 'Cotización', href: '/orden' },
  { id: 3, name: 'Pago', href: '/pago' },
  { id: 4, name: 'Creativo', href: '/creativo' },
  { id: 5, name: 'Evidencia', href: '/evidencia' },
];

export function Stepper({ currentStep, completedSteps, requiresAction = [] }: StepperProps) {
  const router = useRouter();
  const hasData = useCampaignStore((s) => s.selectedScreens.length > 0);

  const getStepStatus = (stepId: number): StepStatus => {
    if (requiresAction.includes(stepId)) return 'requires_action';
    if (completedSteps.includes(stepId)) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'pending';
  };

  const handleReset = () => {
    resetDemo();
    router.push('/');
  };

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-[var(--z-sticky)]">
      <div className="container-app py-4">
        <div className="flex items-center gap-4">
          <ol className="flex items-center justify-between flex-1">
            {steps.map((step, index) => {
              const status = getStepStatus(step.id);
              const isLast = index === steps.length - 1;

              return (
                <li key={step.id} className="flex items-center flex-1">
                  <Link
                    href={step.href}
                    className={cn(
                      'flex items-center gap-3 group',
                      status === 'pending' && 'pointer-events-none opacity-50'
                    )}
                  >
                    <span
                      className={cn(
                        'flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all',
                        status === 'completed' && 'bg-available border-available text-white',
                        status === 'current' && 'bg-accent border-accent text-white',
                        status === 'requires_action' && 'bg-pending border-pending text-white',
                        status === 'pending' && 'bg-white border-border text-muted'
                      )}
                    >
                      {status === 'completed' ? (
                        <Check className="w-5 h-5" />
                      ) : status === 'requires_action' ? (
                        <AlertCircle className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-semibold">{step.id}</span>
                      )}
                    </span>

                    <span
                      className={cn(
                        'text-sm font-medium hidden sm:block',
                        status === 'current' && 'text-accent',
                        status === 'completed' && 'text-foreground',
                        status === 'requires_action' && 'text-pending',
                        status === 'pending' && 'text-muted'
                      )}
                    >
                      {step.name}
                    </span>
                  </Link>

                  {!isLast && (
                    <div
                      className={cn(
                        'flex-1 h-0.5 mx-4',
                        completedSteps.includes(step.id)
                          ? 'bg-available'
                          : 'bg-border'
                      )}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          {hasData && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted hover:text-foreground bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors whitespace-nowrap"
              title="Reiniciar demo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reiniciar demo</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

