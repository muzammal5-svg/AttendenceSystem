import { Clock, UserCheck, UserX, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const activities = [
  {
    id: 1,
    type: 'check-in',
    employee: 'Sarah Johnson',
    time: '09:02 AM',
    status: 'On Time',
  },
  {
    id: 2,
    type: 'check-in',
    employee: 'Michael Chen',
    time: '09:15 AM',
    status: 'Late',
  },
  {
    id: 3,
    type: 'check-out',
    employee: 'Emily Davis',
    time: '06:00 PM',
    status: 'Complete',
  },
  {
    id: 4,
    type: 'absent',
    employee: 'James Wilson',
    time: 'Today',
    status: 'Absent',
  },
  {
    id: 5,
    type: 'check-in',
    employee: 'Lisa Anderson',
    time: '08:55 AM',
    status: 'On Time',
  },
];

const typeIcons = {
  'check-in': UserCheck,
  'check-out': Clock,
  'absent': UserX,
};

const statusStyles = {
  'On Time': 'status-present',
  'Late': 'status-late',
  'Complete': 'status-present',
  'Absent': 'status-absent',
};

export function RecentActivity() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-md animate-fade-in" style={{ animationDelay: '400ms' }}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">Latest attendance updates</p>
      </div>
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = typeIcons[activity.type as keyof typeof typeIcons];
          return (
            <div
              key={activity.id}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors animate-slide-in"
              style={{ animationDelay: `${(index + 5) * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  'h-10 w-10 rounded-full flex items-center justify-center',
                  activity.type === 'absent' ? 'bg-destructive/10' : 'bg-accent/10'
                )}>
                  <Icon className={cn(
                    'h-5 w-5',
                    activity.type === 'absent' ? 'text-destructive' : 'text-accent'
                  )} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{activity.employee}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
              <span className={cn(
                'status-badge',
                statusStyles[activity.status as keyof typeof statusStyles]
              )}>
                {activity.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
