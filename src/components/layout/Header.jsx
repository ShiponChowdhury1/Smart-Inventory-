import React from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, Bell, ChevronDown } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/products': 'Products',
  '/categories': 'Categories',
  '/orders': 'Orders',
  '/restock': 'Restock Queue',
  '/activity': 'Activity Log',
  '/settings': 'Settings',
}

export default function Header({ session, onLogout, onMenuClick, restockCount = 0 }) {
  const location = useLocation()
  const pageTitle = pageTitles[location.pathname] || 'Dashboard'

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'
  }

  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md border-b border-border px-4 lg:px-6 h-16 flex items-center justify-between">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-text-muted hover:text-text-primary transition-colors p-1"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h2 className="text-lg font-syne font-semibold text-text-primary">{pageTitle}</h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-white/5 transition-all">
          <Bell className="h-5 w-5" />
          {restockCount > 0 && (
            <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-accent-red text-[10px] font-bold text-white flex items-center justify-center">
              {restockCount}
            </span>
          )}
        </button>

        {/* User Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="group flex items-center gap-2 rounded-lg p-1.5 hover:bg-white/5 transition-all"
              aria-label="Open user menu"
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{getInitials(session?.name)}</AvatarFallback>
              </Avatar>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-text-primary">{session?.name}</p>
                <p className="text-[10px] text-text-muted capitalize">{session?.role}</p>
              </div>
              <ChevronDown className="hidden sm:block h-4 w-4 text-text-muted transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div>
                <p className="text-sm font-medium">{session?.name}</p>
                <p className="text-xs text-text-muted">{session?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className="text-accent-red focus:text-accent-red cursor-pointer">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
