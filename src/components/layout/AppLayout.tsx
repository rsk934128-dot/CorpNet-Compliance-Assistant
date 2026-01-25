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
  User,
  Search,
} from 'lucide-react';
import Logo from '@/components/Logo';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Button } from '../ui/button';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/companies', label: 'Companies', icon: Building },
  { href: '/dashboard/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/analysis', label: 'Analysis', icon: FileText },
  { href: '/dashboard/compliance', label: 'Compliance', icon: GanttChartSquare },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/login');
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b h-20">
          {/* This space is intentionally left to align with the main header */}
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
        <header className="flex h-20 items-center justify-between border-b bg-card px-6">
            <div className="flex items-center gap-2">
                <div className="h-8 w-8 text-primary">
                    <Logo />
                </div>
                <h1 className="text-xl font-bold text-foreground">corpnet</h1>
            </div>

            <div className="flex items-center gap-4">
                <div className="hidden items-center gap-2 md:flex">
                  <Button variant="secondary" className="flex items-center gap-2" onClick={() => router.push('/dashboard/profile')}>
                      <User className="h-5 w-5" />
                      <span>{user?.displayName}</span>
                  </Button>
                  <Button variant="link" onClick={handleLogout} className="text-primary hover:underline">Logout</Button>
                </div>
                
                <Button variant="ghost" size="icon">
                    <Search className="h-6 w-6 text-muted-foreground" />
                </Button>
              
                <SidebarTrigger />
            </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-background">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
        <footer className="bg-primary p-4 text-center text-xs text-primary-foreground">
          <div className="container mx-auto">
            <p>CorpNet is a document filing service and cannot provide you with legal, tax, or financial advice.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
                <Link href="#" className="hover:underline">Inter</Link>
                <Link href="#" className="hover:underline">Privacy Policy</Link>
                <Link href="#" className="hover:underline">Terms</Link>
                <Link href="#" className="hover:underline">Privacy</Link>
                <Link href="#" className="hover:underline">Copyright</Link>
            </div>
            <p className="mt-4">©{new Date().getFullYear()} CorpNet, Incorporated. All Rights Reserved.</p>
          </div>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}
