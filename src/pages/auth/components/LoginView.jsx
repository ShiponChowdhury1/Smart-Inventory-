import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginView({
  showPassword,
  setShowPassword,
  error,
  setError,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  handleLogin,
  handleDemoLogin,
  onForgotPassword,
  logoImage,
  loginIllustration,
}) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="gradient-mesh" />
      <div className="w-full max-w-6xl z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:flex h-full items-center justify-center">
          <img
            src={loginIllustration}
            alt="Login illustration"
            className="w-full max-w-2xl h-auto rounded-2xl"
          />
        </div>

        <div className="flex h-full items-center justify-center">
          <Card className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl p-2">
            <CardHeader className="text-center pb-2">
              <img
                src={logoImage}
                alt="IOMS logo"
                className="mx-auto h-14 w-14 object-contain mb-4"
              />
              <CardTitle className="text-3xl font-syne font-bold text-accent-blue tracking-tight">Login</CardTitle>
              <CardDescription>Smart Inventory & Order Management</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="loginEmail">Email</Label>
                  <Input
                    id="loginEmail"
                    type="email"
                    value={loginEmail}
                    onChange={e => {
                      setLoginEmail(e.target.value)
                      setError('')
                    }}
                    className="mt-1"
                    placeholder="admin@demo.com"
                  />
                </div>
                <div>
                  <Label htmlFor="loginPassword">Password</Label>
                  <div className="relative mt-1">
                    <Input
                      id="loginPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={e => {
                        setLoginPassword(e.target.value)
                        setError('')
                      }}
                      placeholder="Enter password"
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
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => {
                      onForgotPassword()
                      setError('')
                    }}
                    className="text-xs text-accent-blue hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                {error && <p className="text-sm text-accent-red bg-accent-red/10 p-2 rounded-lg">{error}</p>}
                <Button type="submit" className="w-full">Login</Button>
                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
                  <div className="relative flex justify-center text-xs"><span className="bg-card px-2 text-text-muted">OR CONTINUE WITH</span></div>
                </div>
                <Button type="button" variant="outline" className="w-full" onClick={handleDemoLogin}>Demo Login</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
