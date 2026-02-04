import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'primary' | 'accent' | 'warning' | 'destructive';
  delay?: number;
}

const variantStyles = {
  primary: 'from-primary/20 to-primary/5 border-l-primary',
  accent: 'from-accent/20 to-accent/5 border-l-accent',
  warning: 'from-warning/20 to-warning/5 border-l-warning',
  destructive: 'from-destructive/20 to-destructive/5 border-l-destructive',
};

const iconStyles = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  warning: 'bg-warning/10 text-warning',
  destructive: 'bg-destructive/10 text-destructive',
};

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  variant = 'primary',
  delay = 0,
}: StatCardProps) {
  return (
    <div
      className="stat-card border-l-4 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={cn(
          'stat-card-gradient bg-gradient-to-br',
          variantStyles[variant]
        )}
      />
      <div className="relative flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
          {trend && (
            <div className="flex items-center gap-1">
              <span
                className={cn(
                  'text-xs font-medium',
                  trend.isPositive ? 'text-accent' : 'text-destructive'
                )}
              >
                {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
        <div className={cn('rounded-xl p-3', iconStyles[variant])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
