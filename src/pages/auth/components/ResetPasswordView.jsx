import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Eye, EyeOff, KeyRound } from 'lucide-react'

export default function ResetPasswordView({
  showPassword,
  setShowPassword,
  newPassword,
  setNewPassword,
  confirmNewPassword,
  setConfirmNewPassword,
  error,
  setError,
  handleResetPassword,
}) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="gradient-mesh" />
      <Card className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl z-10">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-14 h-14 bg-accent-green/20 rounded-2xl flex items-center justify-center mb-4">
            <KeyRound className="h-7 w-7 text-accent-green" />
          </div>
          <CardTitle className="text-2xl font-syne">Set New Password</CardTitle>
          <CardDescription>Create a new password for your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <Label htmlFor="newPass">New Password</Label>
              <div className="relative mt-1">
                <Input
                  id="newPass"
                  type={showPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={e => {
                    setNewPassword(e.target.value)
                    setError('')
                  }}
                  placeholder="Min 5 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <Label htmlFor="confirmNewPass">Confirm Password</Label>
              <Input
                id="confirmNewPass"
                type="password"
                value={confirmNewPassword}
                onChange={e => {
                  setConfirmNewPassword(e.target.value)
                  setError('')
                }}
                className="mt-1"
                placeholder="Re-enter password"
              />
            </div>
            {error && <p className="text-sm text-accent-red bg-accent-red/10 p-2 rounded-lg">{error}</p>}
            <Button type="submit" className="w-full" variant="success">Reset Password</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
