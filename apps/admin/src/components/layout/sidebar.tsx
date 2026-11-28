'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Suspense } from 'react';
import { LogOut, Menu } from 'lucide-react';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  CreditCard,
  HelpCircle,
  Bell,
  BarChart3,
  Settings,
  Shield,
  FileText,
  Image,
  Activity,
  ShoppingCart,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAdmin } from '@/providers/admin-provider';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Activity, label: 'Live Operations', href: '/dashboard/live' },
  { icon: MessageSquare, label: 'OTP Delivery', href: '/dashboard/otp' },
  { icon: Calendar, label: 'Bookings', href: '/dashboard/bookings' },
  { icon: ShoppingCart, label: 'Booking carts', href: '/dashboard/drafts' },
  { icon: Users, label: 'Customers', href: '/dashboard/customers' },
  { icon: Briefcase, label: 'Professionals', href: '/dashboard/professionals' },
  { icon: Settings, label: 'Services & Categories', href: '/dashboard/services' },
  { icon: Image, label: 'Banners', href: '/dashboard/banners' },
  { icon: BarChart3, label: 'Popular Skills', href: '/dashboard/popular-skills' },
  { icon: CreditCard, label: 'Payments & Revenue', href: '/dashboard/payments' },
  { icon: HelpCircle, label: 'Support', href: '/dashboard/support' },
  { icon: Bell, label: 'Marketing & Notifications', href: '/dashboard/notifications' },
  { icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { icon: Shield, label: 'Admin Management', href: '/dashboard/admins' },
  { icon: FileText, label: 'Audit Logs', href: '/dashboard/audit-logs' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

function SidebarFallback() {
  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-gray-900 text-white md:w-64">
      <div className="p-4 sm:p-6">
        <h1 className="text-xl font-bold">SAMONA Admin</h1>
      </div>
    </div>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { adminUser, signOut } = useAdmin();

  const roleLabel = adminUser ? adminUser.role.replace(/_/g, ' ').toLowerCase() : 'loading';

  // Highlight exactly one item: the most specific href matching the current
  // path. Without this, `/dashboard` (Overview) would also match every
  // `/dashboard/...` page and stay lit on top of the real section.
  const currentPath = pathname ?? '';
  const activeHref =
    menuItems
      .filter((item) => currentPath === item.href || currentPath.startsWith(`${item.href}/`))
      .sort((a, b) => b.href.length - a.href.length)[0]?.href ?? null;

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-gray-900 text-white md:w-64">
      <div className="p-4 sm:p-6">
        <h1 className="text-xl font-bold">SAMONA Admin</h1>
        <p className="mt-1 text-xs text-gray-400 capitalize">{roleLabel}</p>
      </div>
      <nav aria-label="Admin navigation" className="min-h-0 flex-1 overflow-y-auto px-3 pb-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === activeHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 mb-1 transition-colors sm:py-2',
                isActive
                  ? 'bg-[#054DFF] text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white',
              )}
            >
              <Icon size={20} className="shrink-0" />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="shrink-0 border-t border-gray-800 p-3">
        <div className="px-3 pb-3">
          <p className="truncate text-sm text-white">{adminUser?.profile.fullName ?? 'Admin'}</p>
          <p className="truncate text-xs text-gray-400">{adminUser?.profile.phone ?? ''}</p>
        </div>
        <button
          type="button"
          onClick={() => void signOut()}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-gray-300 transition-colors hover:bg-gray-800 hover:text-white sm:py-2"
        >
          <LogOut size={20} className="shrink-0" />
          <span className="text-sm">Sign out</span>
        </button>
      </div>
    </div>
  );
}

/** Persistent sidebar for tablet and wider viewports. */
export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 md:block">
      <Suspense fallback={<SidebarFallback />}>
        <SidebarContent />
      </Suspense>
    </aside>
  );
}

/** Sticky top bar with an off-canvas copy of the same navigation. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-gray-800 bg-gray-900 px-3 text-white md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label="Open navigation"
          className="-ml-1 rounded-lg p-2 text-gray-200 transition-colors hover:bg-gray-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Menu size={22} />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-[85%] max-w-xs gap-0 border-0 bg-gray-900 p-0 text-white"
        >
          <SheetTitle className="sr-only">Admin navigation</SheetTitle>
          <Suspense fallback={<SidebarFallback />}>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </Suspense>
        </SheetContent>
      </Sheet>
      <h1 className="truncate text-base font-semibold">SAMONA Admin</h1>
    </div>
  );
}
