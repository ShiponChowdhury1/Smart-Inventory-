import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, KeyRound } from 'lucide-react'

export default function ForgotPasswordView({ forgotEmail, setForgotEmail, error, setError, loading, handleForgotSubmit, onBack }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="gradient-mesh" />
      <Card className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl z-10">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-14 h-14 bg-accent-amber/20 rounded-2xl flex items-center justify-center mb-4">
            <KeyRound className="h-7 w-7 text-accent-amber" />
          </div>
          <CardTitle className="text-2xl font-syne">Forgot Password</CardTitle>
          <CardDescription>Enter your email to receive a verification code</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div>
              <Label htmlFor="forgotEmail">Email Address</Label>
              <Input
                id="forgotEmail"
                type="email"
                value={forgotEmail}
                onChange={e => {
                  setForgotEmail(e.target.value)
                  setError('')
                }}
                className="mt-1"
                placeholder="you@example.com"
              />
            </div>
            {error && <p className="text-sm text-accent-red bg-accent-red/10 p-2 rounded-lg">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </Button>
            <Button type="button" variant="ghost" className="w-full" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
