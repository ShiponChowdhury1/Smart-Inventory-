import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Shield } from 'lucide-react'

export default function OtpVerificationView({ forgotEmail, otpValue, setOtpValue, error, setError, generatedOtp, handleOtpVerify, onBack }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="gradient-mesh" />
      <Card className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl z-10">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-14 h-14 bg-accent-purple/20 rounded-2xl flex items-center justify-center mb-4">
            <Shield className="h-7 w-7 text-accent-purple" />
          </div>
          <CardTitle className="text-2xl font-syne">Verify OTP</CardTitle>
          <CardDescription>Enter the 6-digit code sent to <span className="text-accent-blue">{forgotEmail}</span></CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleOtpVerify} className="space-y-4">
            <div>
              <Label htmlFor="otp">Verification Code</Label>
              <Input
                id="otp"
                type="text"
                maxLength={6}
                value={otpValue}
                onChange={e => {
                  setOtpValue(e.target.value.replace(/\D/g, ''))
                  setError('')
                }}
                className="mt-1 text-center text-2xl tracking-[0.5em] font-mono"
                placeholder="------"
              />
            </div>
            {generatedOtp && (
              <div className="text-xs text-text-muted bg-surface p-2 rounded-lg text-center">
                Demo mode - OTP: <span className="text-accent-green font-mono font-bold">{generatedOtp}</span>
              </div>
            )}
            {error && <p className="text-sm text-accent-red bg-accent-red/10 p-2 rounded-lg">{error}</p>}
            <Button type="submit" className="w-full">Verify OTP</Button>
            <Button type="button" variant="ghost" className="w-full" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
