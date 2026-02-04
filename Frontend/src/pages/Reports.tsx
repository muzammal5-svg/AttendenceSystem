import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Download, FileText, TrendingUp, Users, Calendar } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

const monthlyData = [
  { month: 'Jan', attendance: 94, target: 95 },
  { month: 'Feb', attendance: 92, target: 95 },
  { month: 'Mar', attendance: 96, target: 95 },
  { month: 'Apr', attendance: 93, target: 95 },
  { month: 'May', attendance: 95, target: 95 },
  { month: 'Jun', attendance: 91, target: 95 },
];

const reportTypes = [
  {
    title: 'Monthly Attendance Report',
    description: 'Complete attendance summary for the month',
    icon: Calendar,
    color: 'primary',
  },
  {
    title: 'Employee Performance',
    description: 'Individual attendance and punctuality metrics',
    icon: Users,
    color: 'accent',
  },
  {
    title: 'Trend Analysis',
    description: 'Attendance patterns and trends over time',
    icon: TrendingUp,
    color: 'warning',
  },
  {
    title: 'Custom Report',
    description: 'Generate reports with custom parameters',
    icon: FileText,
    color: 'muted',
  },
];

const colorStyles = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  warning: 'bg-warning/10 text-warning',
  muted: 'bg-muted text-muted-foreground',
};

export default function Reports() {
  return (
    <MainLayout title="Reports">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
            <p className="text-muted-foreground">Generate and download attendance reports</p>
          </div>
          <div className="flex gap-3">
            <Select defaultValue="2024">
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="q1">
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Quarter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="q1">Q1</SelectItem>
                <SelectItem value="q2">Q2</SelectItem>
                <SelectItem value="q3">Q3</SelectItem>
                <SelectItem value="q4">Q4</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportTypes.map((report, index) => (
            <div
              key={report.title}
              className="rounded-xl bg-card shadow-md p-5 hover:shadow-lg transition-shadow cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 ${colorStyles[report.color as keyof typeof colorStyles]}`}>
                <report.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{report.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
              <Button variant="outline" size="sm" className="w-full gap-2">
                <Download className="h-4 w-4" />
                Generate
              </Button>
            </div>
          ))}
        </div>

        {/* Attendance Trend Chart */}
        <div className="rounded-xl bg-card shadow-md p-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Attendance Rate Trend</h3>
              <p className="text-sm text-muted-foreground">Monthly attendance percentage vs target</p>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis
                  domain={[85, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`${value}%`, '']}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="hsl(var(--muted-foreground))"
                  strokeDasharray="5 5"
                  strokeWidth={2}
                  dot={false}
                  name="Target"
                />
                <Area
                  type="monotone"
                  dataKey="attendance"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAttendance)"
                  name="Attendance"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-card shadow-md p-6 animate-fade-in" style={{ animationDelay: '500ms' }}>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Average Attendance Rate</h4>
            <p className="text-3xl font-bold text-foreground">93.5%</p>
            <p className="text-sm text-accent mt-1">+2.1% from last quarter</p>
          </div>
          <div className="rounded-xl bg-card shadow-md p-6 animate-fade-in" style={{ animationDelay: '600ms' }}>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Total Working Days</h4>
            <p className="text-3xl font-bold text-foreground">132</p>
            <p className="text-sm text-muted-foreground mt-1">This quarter</p>
          </div>
          <div className="rounded-xl bg-card shadow-md p-6 animate-fade-in" style={{ animationDelay: '700ms' }}>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Reports Generated</h4>
            <p className="text-3xl font-bold text-foreground">24</p>
            <p className="text-sm text-muted-foreground mt-1">This month</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
