import { cn } from '@/lib/utils';

type BadgeVariant = 'available' | 'limited' | 'unavailable' | 'pending' | 'approved' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  available: 'bg-available/10 text-available border-available/20',
  limited: 'bg-limited/10 text-limited border-limited/20',
  unavailable: 'bg-unavailable/10 text-unavailable border-unavailable/20',
  pending: 'bg-pending/10 text-pending border-pending/20',
  approved: 'bg-approved/10 text-approved border-approved/20',
  default: 'bg-gray-100 text-gray-700 border-gray-200',
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

