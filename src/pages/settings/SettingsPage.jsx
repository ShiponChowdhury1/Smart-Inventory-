import React, { useState } from 'react'
import { Settings, User, Lock, Eye, EyeOff } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export default function SettingsPage({ store, toast }) {
  const [profileData, setProfileData] = useState({
    name: store.session?.name || '',
    email: store.session?.email || '',
    phone: store.session?.phone || '',
    jobTitle: store.session?.jobTitle || 'Administrator',
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    showCurrent: false,
    showNew: false,
    showConfirm: false,
  })

  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'
  }

  // Profile update handlers
  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileData(prev => ({ ...prev, [name]: value }))
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setErrors({})
    setLoading(true)

    try {
      // Validation
      if (!profileData.name.trim()) {
        setErrors(prev => ({ ...prev, name: 'Name is required' }))
        setLoading(false)
        return
      }
      if (!profileData.email.trim()) {
        setErrors(prev => ({ ...prev, email: 'Email is required' }))
        setLoading(false)
        return
      }

      // Check if email is unique (if changed)
      if (profileData.email !== store.session.email) {
        const emailExists = store.users.some(u => u.email === profileData.email && u.id !== store.session.id)
        if (emailExists) {
          setErrors(prev => ({ ...prev, email: 'Email already in use' }))
          setLoading(false)
          return
        }
      }

      // Update profile
      const result = store.updateUserProfile(store.session.id, {
        name: profileData.name.trim(),
        email: profileData.email.trim(),
        phone: profileData.phone || '',
        jobTitle: profileData.jobTitle || 'Administrator',
      })

      if (result.success) {
        toast.success('Profile updated successfully!')
      } else {
        toast.error('Failed to update profile')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  // Password change handlers
  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({ ...prev, [name]: value }))
  }

  const togglePasswordVisibility = (field) => {
    const showField = `show${field.charAt(0).toUpperCase()}${field.slice(1)}`
    setPasswordData(prev => ({ ...prev, [showField]: !prev[showField] }))
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setErrors({})
    setLoading(true)

    try {
      // Validation
      if (!passwordData.currentPassword) {
        setErrors(prev => ({ ...prev, currentPassword: 'Current password is required' }))
        setLoading(false)
        return
      }
      if (!passwordData.newPassword) {
        setErrors(prev => ({ ...prev, newPassword: 'New password is required' }))
        setLoading(false)
        return
      }
      if (passwordData.newPassword.length < 5) {
        setErrors(prev => ({ ...prev, newPassword: 'Password must be at least 5 characters' }))
        setLoading(false)
        return
      }
      if (passwordData.newPassword !== passwordData.confirmPassword) {
        setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }))
        setLoading(false)
        return
      }

      // Change password
      const result = store.changePassword(
        store.session.id,
        passwordData.currentPassword,
        passwordData.newPassword
      )

      if (result.success) {
        toast.success('Password changed successfully!')
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
          showCurrent: false,
          showNew: false,
          showConfirm: false,
        })
      } else {
        setErrors(prev => ({ ...prev, currentPassword: result.error }))
        toast.error(result.error)
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-accent-blue/10 rounded-lg">
          <Settings className="h-6 w-6 text-accent-blue" />
        </div>
        <div>
          <h1 className="text-2xl font-syne font-bold text-text-primary">Settings</h1>
          <p className="text-sm text-text-muted">Manage your account and security preferences</p>
        </div>
      </div>

      <Separator />

      {/* Settings Tabs */}
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Profile</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Lock className="h-4 w-4" />
            <span>Security</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="w-full md:max-w-2xl">
            <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details and how others see you.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Avatar Section */}
                <div className="space-y-3">
                  <Label>Profile Picture</Label>
                  <p className="text-xs text-text-muted">JPG, GIF or PNG. Max size of 2MB.</p>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarFallback className="text-lg font-semibold">
                        {getInitials(profileData.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                        className="text-blue-600 hover:text-blue-700"
                      >
                        Upload New
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                        className="text-red-600 hover:text-red-700"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-text-muted italic">Image upload feature coming soon</p>
                </div>

                <Separator />

                {/* Form Fields */}
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-text-primary font-semibold">
                        FULL NAME
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={profileData.name}
                        onChange={handleProfileChange}
                        className={errors.name ? 'border-red-500' : ''}
                        disabled={loading}
                      />
                      {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-text-primary font-semibold">
                        EMAIL ADDRESS
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={profileData.email}
                        onChange={handleProfileChange}
                        className={errors.email ? 'border-red-500' : ''}
                        disabled={loading}
                      />
                      {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-text-primary font-semibold">
                        PHONE NUMBER
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={profileData.phone}
                        onChange={handleProfileChange}
                        placeholder="+1 (555) 000-0000"
                        disabled={loading}
                      />
                    </div>

                    {/* Job Title */}
                    <div className="space-y-2">
                      <Label htmlFor="jobTitle" className="text-text-primary font-semibold">
                        JOB TITLE / ROLE
                      </Label>
                      <Input
                        id="jobTitle"
                        name="jobTitle"
                        value={profileData.jobTitle}
                        onChange={handleProfileChange}
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button
                      type="submit"
                      className="bg-accent-blue hover:bg-accent-blue/90"
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </form>
              </div>
            </CardContent>
          </Card>
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="w-full md:max-w-md">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>
                Ensure your account is using a long, random password to stay secure.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} className="space-y-4">
                {/* Current Password */}
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="text-text-primary font-semibold">
                    CURRENT PASSWORD
                  </Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      name="currentPassword"
                      type={passwordData.showCurrent ? 'text' : 'password'}
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className={errors.currentPassword ? 'border-red-500 pr-10' : 'pr-10'}
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility('current')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-muted hover:text-text-primary"
                      disabled={loading}
                    >
                      {passwordData.showCurrent ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.currentPassword && (
                    <p className="text-xs text-red-500">{errors.currentPassword}</p>
                  )}
                </div>

                <Separator />

                {/* New Password */}
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-text-primary font-semibold">
                    NEW PASSWORD
                  </Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      name="newPassword"
                      type={passwordData.showNew ? 'text' : 'password'}
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      className={errors.newPassword ? 'border-red-500 pr-10' : 'pr-10'}
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility('new')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-muted hover:text-text-primary"
                      disabled={loading}
                    >
                      {passwordData.showNew ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.newPassword && (
                    <p className="text-xs text-red-500">{errors.newPassword}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-text-primary font-semibold">
                    CONFIRM NEW PASSWORD
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={passwordData.showConfirm ? 'text' : 'password'}
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      className={errors.confirmPassword ? 'border-red-500 pr-10' : 'pr-10'}
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility('confirm')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-muted hover:text-text-primary"
                      disabled={loading}
                    >
                      {passwordData.showConfirm ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-xs text-red-500">{errors.confirmPassword}</p>
                  )}
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    type="submit"
                    className="bg-accent-blue hover:bg-accent-blue/90"
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Update Password'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
