import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { authAPI } from '@/services/api';
import { useToast } from '@/hooks/use-toast';

const ApiTest = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  const { toast } = useToast();

  const testPing = async () => {
    setLoading(true);
    try {
      const response = await authAPI.ping();
      setResult(`Ping successful: ${response}`);
      toast({
        title: 'Success',
        description: 'Backend connection successful!',
      });
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Connection failed';
      setResult(`Ping failed: ${message}`);
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const testSignup = async () => {
    setLoading(true);
    try {
      const testData = {
        name: 'Test User ' + Date.now(),
        email: `test${Date.now()}@example.com`,
        password: 'password123'
      };
      
      const response = await authAPI.signup(testData);
      setResult(`Signup successful: ${JSON.stringify(response, null, 2)}`);
      toast({
        title: 'Success',
        description: 'Signup test successful!',
      });
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Signup failed';
      const details = error.response?.data || error;
      setResult(`Signup failed: ${message}\nDetails: ${JSON.stringify(details, null, 2)}`);
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>API Connection Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={testPing} disabled={loading} className="w-full">
          {loading ? 'Testing...' : 'Test Backend Connection'}
        </Button>
        <Button onClick={testSignup} disabled={loading} className="w-full" variant="outline">
          {loading ? 'Testing...' : 'Test Signup API'}
        </Button>
        {result && (
          <div className="p-3 bg-muted rounded-md max-h-60 overflow-auto">
            <pre className="text-sm whitespace-pre-wrap">{result}</pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ApiTest;