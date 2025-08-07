'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  Users,
  FileText,
  ShoppingCart,
  Bell,
  MapPin,
  Award,
  Settings,
  Menu,
  X,
  MessageSquare,
  TrendingUp,
  Briefcase,
  Building2,
  Leaf
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'MSMEs',
    href: '/msmes',
    icon: Users,
  },
  {
    name: 'Invoice Discounting',
    href: '/invoicing',
    icon: FileText,
  },
  {
    name: 'Marketplace',
    href: '/marketplace',
    icon: ShoppingCart,
  },
  {
    name: 'Tenders',
    href: '/tenders',
    icon: Bell,
  },
  {
    name: 'Roadshows',
    href: '/roadshows',
    icon: MapPin,
  },
  {
    name: 'Local Champions',
    href: '/champions',
    icon: Award,
  },
  {
    name: 'Business Tools',
    href: '/tools',
    icon: Briefcase,
  },
  {
    name: 'Green Credits',
    href: '/green-credits',
    icon: Leaf,
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: TrendingUp,
  },
  {
    name: 'WhatsApp Hub',
    href: '/whatsapp',
    icon: MessageSquare,
  },
]

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900">
      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-slate-800/95 via-blue-900/90 to-indigo-900/95 backdrop-blur-sm shadow-xl border-r border-blue-500/30 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-blue-500/30 bg-gradient-to-r from-slate-800/95 to-blue-900/95 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-blue-400" />
            <span className="text-xl font-bold text-white">MSME Platform</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white hover:bg-blue-500/20"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
        
        <nav className="flex-1 overflow-y-auto px-3 py-6">
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 group",
                    isActive
                      ? "bg-blue-500/20 text-blue-300 border border-blue-500/30 shadow-lg"
                      : "text-slate-300 hover:bg-blue-500/10 hover:text-white hover:scale-105"
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className={cn(
                    "mr-3 h-5 w-5 transition-colors",
                    isActive ? "text-blue-400" : "text-slate-400 group-hover:text-blue-300"
                  )} />
                  {item.name}
                  {isActive && (
                    <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  )}
                </Link>
              )
            })}
          </div>
        </nav>
        
        <div className="flex-shrink-0 p-4 border-t border-blue-500/30 bg-gradient-to-r from-slate-800/50 to-blue-900/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-lg">
              AP
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Admin Panel</p>
              <p className="text-xs text-slate-400 truncate">Platform Manager</p>
            </div>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" title="Online" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-gradient-to-r from-slate-800/95 to-blue-900/95 shadow-lg border-b border-blue-500/30 lg:hidden flex-shrink-0">
          <div className="flex items-center justify-between h-16 px-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
              className="text-white hover:bg-blue-500/20"
            >
              <Menu className="h-6 w-6" />
            </Button>
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-blue-400" />
              <span className="text-lg font-semibold text-white">MSME Platform</span>
            </div>
            <div className="w-10 flex justify-center">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-transparent">
          {children}
        </main>
      </div>

      {/* Enhanced Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden transition-all duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
