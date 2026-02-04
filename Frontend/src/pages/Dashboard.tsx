import { MainLayout } from '@/components/layout/MainLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { AttendanceChart } from '@/components/dashboard/AttendanceChart';
import { AttendancePieChart } from '@/components/dashboard/AttendancePieChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';

export default function Dashboard() {
  return (
    <MainLayout title="Dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Employees"
          value={220}
          description="Active workforce"
          icon={Users}
          variant="primary"
          trend={{ value: 5.2, isPositive: true }}
          delay={0}
        />
        <StatCard
          title="Present Today"
          value={186}
          description="84.5% attendance rate"
          icon={UserCheck}
          variant="accent"
          trend={{ value: 2.1, isPositive: true }}
          delay={100}
        />
        <StatCard
          title="Absent Today"
          value={12}
          description="5.4% of workforce"
          icon={UserX}
          variant="destructive"
          trend={{ value: 1.5, isPositive: false }}
          delay={200}
        />
        <StatCard
          title="Late Check-ins"
          value={22}
          description="10% of present"
          icon={Clock}
          variant="warning"
          trend={{ value: 0.8, isPositive: false }}
          delay={300}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <AttendanceChart />
        </div>
        <AttendancePieChart />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity />
        <div className="rounded-xl bg-card p-6 shadow-md animate-fade-in" style={{ animationDelay: '500ms' }}>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
            <p className="text-sm text-muted-foreground">Common tasks and shortcuts</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Add Employee', icon: Users },
              { label: 'Mark Attendance', icon: UserCheck },
              { label: 'Generate Report', icon: Clock },
              { label: 'View Schedule', icon: Clock },
            ].map((action, index) => (
              <button
                key={action.label}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-border hover:bg-muted/50 hover:border-primary/50 transition-all duration-200 group"
              >
                <action.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-sm font-medium text-foreground">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
