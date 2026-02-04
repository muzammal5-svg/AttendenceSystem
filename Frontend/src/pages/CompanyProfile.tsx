import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Building2, Upload, Save } from 'lucide-react';

export default function CompanyProfile() {
  return (
    <MainLayout title="Company Profile">
      <div className="max-w-4xl space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Company Profile</h2>
          <p className="text-muted-foreground">Manage your organization's information</p>
        </div>

        {/* Profile Form */}
        <div className="rounded-xl bg-card shadow-md p-8 animate-fade-in">
          <div className="space-y-8">
            {/* Logo Upload */}
            <div className="flex items-start gap-6">
              <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-primary/10 border-2 border-dashed border-primary/30">
                <Building2 className="h-10 w-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Company Logo</h3>
                <p className="text-sm text-muted-foreground">
                  Upload your company logo. Recommended size: 200x200px
                </p>
                <Button variant="outline" className="gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Logo
                </Button>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  placeholder="Enter company name"
                  defaultValue="TechCorp Industries"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  placeholder="Enter industry"
                  defaultValue="Technology"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="company@example.com"
                  defaultValue="contact@techcorp.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="+1 (555) 000-0000"
                  defaultValue="+1 (555) 123-4567"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  placeholder="https://example.com"
                  defaultValue="https://techcorp.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employees">Number of Employees</Label>
                <Input
                  id="employees"
                  type="number"
                  placeholder="0"
                  defaultValue="220"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                placeholder="Enter company address"
                defaultValue="123 Business Park, Suite 456, San Francisco, CA 94105"
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Company Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description of your company"
                defaultValue="TechCorp Industries is a leading technology company specializing in enterprise software solutions. We empower businesses with innovative tools for workforce management and digital transformation."
                className="min-h-[120px]"
              />
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-card shadow-md p-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h3 className="font-semibold text-foreground mb-4">Departments</h3>
            <div className="space-y-2">
              {['Engineering', 'Design', 'Marketing', 'Sales', 'HR', 'Finance'].map((dept) => (
                <div key={dept} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm">{dept}</span>
                  <span className="text-xs text-muted-foreground">Active</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-card shadow-md p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <h3 className="font-semibold text-foreground mb-4">Office Locations</h3>
            <div className="space-y-2">
              {[
                { name: 'Headquarters', location: 'San Francisco, CA' },
                { name: 'Branch Office', location: 'New York, NY' },
                { name: 'Remote Hub', location: 'Austin, TX' },
              ].map((office) => (
                <div key={office.name} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm">{office.name}</span>
                  <span className="text-xs text-muted-foreground">{office.location}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
