import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { month: 'Jan', present: 245, absent: 15 },
  { month: 'Feb', present: 238, absent: 22 },
  { month: 'Mar', present: 250, absent: 10 },
  { month: 'Apr', present: 242, absent: 18 },
  { month: 'May', present: 248, absent: 12 },
  { month: 'Jun', present: 235, absent: 25 },
];

export function AttendanceChart() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-md animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Monthly Attendance Overview</h3>
        <p className="text-sm text-muted-foreground">Present vs Absent employees per month</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-lg)',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => <span className="text-sm text-muted-foreground capitalize">{value}</span>}
            />
            <Bar
              dataKey="present"
              fill="hsl(var(--accent))"
              radius={[4, 4, 0, 0]}
              name="Present"
            />
            <Bar
              dataKey="absent"
              fill="hsl(var(--destructive))"
              radius={[4, 4, 0, 0]}
              name="Absent"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
