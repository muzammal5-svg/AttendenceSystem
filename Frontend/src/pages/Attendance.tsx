import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CalendarIcon, Download } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const attendanceData = [
  { id: 1, employee: 'Sarah Johnson', date: '2024-01-15', checkIn: '09:02 AM', checkOut: '06:05 PM', status: 'Present' },
  { id: 2, employee: 'Michael Chen', date: '2024-01-15', checkIn: '09:15 AM', checkOut: '06:30 PM', status: 'Late' },
  { id: 3, employee: 'Emily Davis', date: '2024-01-15', checkIn: '08:55 AM', checkOut: '05:45 PM', status: 'Present' },
  { id: 4, employee: 'James Wilson', date: '2024-01-15', checkIn: '-', checkOut: '-', status: 'Absent' },
  { id: 5, employee: 'Lisa Anderson', date: '2024-01-15', checkIn: '09:00 AM', checkOut: '06:00 PM', status: 'Present' },
  { id: 6, employee: 'Robert Brown', date: '2024-01-15', checkIn: '08:45 AM', checkOut: '05:30 PM', status: 'Present' },
  { id: 7, employee: 'Jennifer Taylor', date: '2024-01-15', checkIn: '09:30 AM', checkOut: '06:15 PM', status: 'Late' },
  { id: 8, employee: 'David Martinez', date: '2024-01-15', checkIn: '09:05 AM', checkOut: '06:00 PM', status: 'Present' },
];

const statusStyles = {
  Present: 'status-present',
  Late: 'status-late',
  Absent: 'status-absent',
};

export default function Attendance() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <MainLayout title="Attendance">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Attendance Records</h2>
            <p className="text-muted-foreground">Track and manage employee attendance</p>
          </div>
          <div className="flex gap-3">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-[240px] justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-accent/10 border border-accent/20 p-4 animate-fade-in">
            <p className="text-sm font-medium text-accent">Present</p>
            <p className="text-2xl font-bold text-foreground">186</p>
          </div>
          <div className="rounded-xl bg-warning/10 border border-warning/20 p-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <p className="text-sm font-medium text-warning">Late</p>
            <p className="text-2xl font-bold text-foreground">22</p>
          </div>
          <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <p className="text-sm font-medium text-destructive">Absent</p>
            <p className="text-2xl font-bold text-foreground">12</p>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="rounded-xl bg-card shadow-md overflow-hidden animate-fade-in" style={{ animationDelay: '300ms' }}>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold">#</TableHead>
                <TableHead className="font-semibold">Employee</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold">Check In</TableHead>
                <TableHead className="font-semibold">Check Out</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceData.map((record, index) => (
                <TableRow
                  key={record.id}
                  className="table-row-hover animate-fade-in"
                  style={{ animationDelay: `${(index + 4) * 50}ms` }}
                >
                  <TableCell className="text-muted-foreground">{record.id}</TableCell>
                  <TableCell className="font-medium">{record.employee}</TableCell>
                  <TableCell className="text-muted-foreground">{record.date}</TableCell>
                  <TableCell className={record.checkIn === '-' ? 'text-muted-foreground' : ''}>
                    {record.checkIn}
                  </TableCell>
                  <TableCell className={record.checkOut === '-' ? 'text-muted-foreground' : ''}>
                    {record.checkOut}
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        'status-badge',
                        statusStyles[record.status as keyof typeof statusStyles]
                      )}
                    >
                      {record.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing 1-8 of 220 records
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
              1
            </Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
