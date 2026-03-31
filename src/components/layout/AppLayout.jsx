import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import ConfirmDialog from '@/components/shared/ConfirmDialog'

export default function AppLayout({ children, store }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const { session, logout, restockQueue } = store

  if (!session) {
    return <Navigate to="/auth" replace />
  }

  const handleLogoutClick = () => {
    setShowLogoutDialog(true)
  }

  const handleLogoutConfirm = () => {
    setShowLogoutDialog(false)
    logout()
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        session={session}
        onLogout={handleLogoutClick}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col lg:ml-[260px]">
        <Header
          session={session}
          onLogout={handleLogoutClick}
          onMenuClick={() => setSidebarOpen(true)}
          restockCount={restockQueue.length}
        />
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-6 overflow-auto">
          <div className="page-enter">
            {children}
          </div>
        </main>
      </div>
      <ConfirmDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        title="Logout"
        description="Are you sure you want to logout?"
        confirmText="Logout"
        onConfirm={handleLogoutConfirm}
      />
    </div>
  )
}
