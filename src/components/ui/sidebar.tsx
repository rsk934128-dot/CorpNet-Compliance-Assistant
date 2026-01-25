'use client';

import * as React from 'react';
import { PanelLeft, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button, type ButtonProps } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// --- Context ---

interface SidebarContextProps {
  isExpanded: boolean;
  isMobileOpen: boolean;
  setIsMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const SidebarContext = React.createContext<SidebarContextProps | undefined>(undefined);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}

// --- Media Query Hook ---

function useMediaQuery(query: string) {
  const [value, setValue] = React.useState(false);

  React.useEffect(() => {
    function onChange(event: MediaQueryListEvent) {
      setValue(event.matches);
    }

    const result = window.matchMedia(query);
    result.addEventListener('change', onChange);
    setValue(result.matches);

    return () => result.removeEventListener('change', onChange);
  }, [query]);

  return value;
}

// --- Provider ---

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  // For this app, sidebar is always expanded on desktop
  const isExpanded = isDesktop;

  React.useEffect(() => {
    if (isDesktop) {
      setIsMobileOpen(false);
    }
  }, [isDesktop]);
  
  const contextValue = React.useMemo(() => ({
    isExpanded,
    isMobileOpen,
    setIsMobileOpen
  }), [isExpanded, isMobileOpen]);

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div className={cn('md:flex')}>{children}</div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
}

// --- Main Components ---

export const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isExpanded, isMobileOpen, setIsMobileOpen } = useSidebar();

  return (
    <>
      <aside
        ref={ref}
        className={cn(
          'fixed top-0 left-0 z-50 h-screen flex-col border-r bg-card transition-transform duration-300 ease-in-out md:sticky md:flex',
          isExpanded ? 'w-64' : 'w-16',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
          className
        )}
        {...props}
      />
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
});
Sidebar.displayName = 'Sidebar';

export const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('flex min-h-screen w-full flex-1 flex-col', className)}
      {...props}
    />
  );
});
SidebarInset.displayName = 'SidebarInset';


// --- Sidebar Sections ---

export const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isExpanded } = useSidebar();
  return (
    <div
      ref={ref}
      className={cn(
        'flex h-14 items-center',
        isExpanded ? 'px-4' : 'justify-center',
        className
      )}
      {...props}
    />
  );
});
SidebarHeader.displayName = 'SidebarHeader';

export const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex-1 overflow-y-auto overflow-x-hidden', className)}
    {...props}
  />
));
SidebarContent.displayName = 'SidebarContent';

export const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('mt-auto p-2', className)}
    {...props}
  />
));
SidebarFooter.displayName = 'SidebarFooter';

// --- Menu Components ---

export const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul ref={ref} className={cn('flex flex-col gap-1 p-2', className)} {...props} />
));
SidebarMenu.displayName = 'SidebarMenu';

export const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn('w-full', className)} {...props} />
));
SidebarMenuItem.displayName = 'SidebarMenuItem';

export const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  ButtonProps & { isActive?: boolean; tooltip?: string; children: React.ReactNode }
>(({ className, isActive, tooltip, children, ...props }, ref) => {
  const { isExpanded } = useSidebar();
  const [icon, label] = React.Children.toArray(children);

  const content = (
    <Button
      ref={ref}
      variant={isActive ? 'secondary' : 'ghost'}
      className={cn(
        'h-10 w-full',
        isExpanded ? 'justify-start' : 'justify-center',
        className
      )}
      {...props}
    >
      {icon}
      {isExpanded && label}
    </Button>
  );

  if (!isExpanded && tooltip) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right">
          <p>{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return content;
});
SidebarMenuButton.displayName = 'SidebarMenuButton';


// --- Trigger for mobile ---

export const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(({ className, ...props }, ref) => {
  const { isMobileOpen, setIsMobileOpen } = useSidebar();
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      className={cn('md:hidden', className)}
      onClick={() => setIsMobileOpen(!isMobileOpen)}
      {...props}
    >
      {isMobileOpen ? <X /> : <PanelLeft />}
      <span className="sr-only">{isMobileOpen ? 'Close sidebar' : 'Open sidebar'}</span>
    </Button>
  );
});
SidebarTrigger.displayName = 'SidebarTrigger';
