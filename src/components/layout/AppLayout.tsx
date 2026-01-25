'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from '../ui/sidebar';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  FileText,
  GanttChartSquare,
  Building,
  ShoppingCart,
  Settings,
  Search,
  Menu,
} from 'lucide-react';
import Logo from '@/components/Logo';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/companies', label: 'Companies', icon: Building },
  { href: '/dashboard/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/analysis', label: 'Analysis', icon: FileText },
  { href: '/dashboard/compliance', label: 'Compliance', icon: GanttChartSquare },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 text-primary">
                <Logo />
            </div>
            <h1 className="text-xl font-semibold font-headline">CorpNet</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="border-t">
            <Link href="/dashboard/settings">
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </Link>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-end border-b bg-card px-4 gap-4 lg:px-6">
            <SidebarTrigger className="mr-auto md:hidden" />
            <Search className="h-5 w-5 text-muted-foreground" />
            <Menu className="h-5 w-5 text-muted-foreground" />
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-background/80">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
        <footer className="border-t bg-card p-4 text-center text-xs text-muted-foreground">
          <p>CorpNet is a document filing service and cannot provide you with legal, tax, or financial advice.</p>
          <p className="mt-2">©{new Date().getFullYear()} CorpNet, Incorporated. All Rights Reserved.</p>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}
