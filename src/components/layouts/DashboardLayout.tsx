"use client";

import { useState, Suspense } from "react";
import { useAuth } from '@/context/auth-context-unified';
import { usePathname } from "next/navigation";
import { Button } from '@/components/ui/unified';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Menu, LogOut, User, Settings, Bell } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { ModeToggle } from "@/components/mode-toggle";
import {
  NavLink,
  NavSection,
  navigationItems,
} from "@/components/navigation/nav-links";
import { Logo } from "../ui/logo";
import { useTheme } from "next-themes";

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const _pathname = usePathname();
  const { toast: _toast } = useToast();
  const router = useRouter();
  const { theme: _theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSubmenu = (title: string) => {
    setExpandedMenu(expandedMenu === title ? null : title);
  };

  const handleNavLinkClick = () => {
    if (sidebarCollapsed) {
      setSidebarCollapsed(false);
    }
  };

  const renderNavigation = () => {
    return navigationItems.map((item) => {
      if (item.items) {
        return (
          <NavSection
            key={item.title}
            title={item.title}
            icon={item.icon}
            items={item.items}
            isActive={expandedMenu === item.title}
            onClick={() => toggleSubmenu(item.title)}
          />
        );
      }

      return (
        <NavLink
          key={item.title}
          href={item.href}
          icon={item.icon}
          label={item.title}
        />
      );
    });
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-14 items-center">
          <div className="flex items-center px-4 md:px-6">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[240px] sm:w-[280px]">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2 px-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {user?.firstName?.[0] || "J"}
                        {user?.lastName?.[0] || "D"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        {user?.firstName} {user?.lastName}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {user?.email}
                      </span>
                    </div>
                  </div>
                  <nav className="flex flex-col gap-1">
                    {renderNavigation()}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
            <div className="flex items-center gap-2 ml-4">
              <Logo />
            </div>
          </div>
          <div className="flex items-center gap-2 ml-auto px-4 md:px-6">
            <ModeToggle />
            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      {user?.firstName?.[0] || "J"}
                      {user?.lastName?.[0] || "D"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content with Sidebar */}
      <div className="flex h-[calc(100vh-3.5rem)]">
        {/* Sidebar */}
        <aside
          className={`
            transition-all duration-300 ease-in-out
            bg-background border-r
            ${sidebarCollapsed ? 'w-16' : 'w-64'}
            hidden md:flex flex-col
            fixed top-14 bottom-0
          `}
        >
          {/* Collapse button positioned at top */}
          <div
            className={`flex items-center ${
              sidebarCollapsed ? 'justify-start px-1' : 'justify-end px-2'
            } py-1`}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                if (!sidebarCollapsed) {
                  setExpandedMenu(null);
                }
                setSidebarCollapsed(!sidebarCollapsed);
              }}
              aria-label={
                sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
              }
              className="h-8 w-8"
            >
              {sidebarCollapsed ? (
                <Menu className="h-4 w-4" />
              ) : (
                <span className="text-lg">×</span>
              )}
            </Button>
          </div>
          <ScrollArea className="flex-1 mt-1">
            <nav className="flex flex-col gap-1 px-2 py-1">
              {navigationItems.map((item) =>
                item.items ? (
                  <NavSection
                    key={item.title}
                    title={sidebarCollapsed ? '' : item.title}
                    icon={item.icon}
                    items={item.items}
                    isActive={expandedMenu === item.title}
                    onClick={() => {
                      if (sidebarCollapsed) {
                        setTimeout(() => {
                          setSidebarCollapsed(false);
                        }, 50);
                      } else {
                        toggleSubmenu(item.title);
                      }
                    }}
                    onItemClick={handleNavLinkClick}
                  />
                ) : (
                  <NavLink
                    key={item.title}
                    href={item.href}
                    icon={item.icon}
                    label={sidebarCollapsed ? '' : item.title}
                    onClick={handleNavLinkClick}
                  />
                )
              )}
            </nav>
          </ScrollArea>
        </aside>

        {/* Main Content */}
        <main className={`
          flex-1 overflow-auto
          ${sidebarCollapsed ? 'md:pl-16' : 'md:pl-64'}
          w-full
        `}>
          {children}
        </main>
      </div>
    </div>
  );
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-14 items-center">
            <div className="flex items-center px-4 md:px-6">
              <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-32 bg-muted rounded animate-pulse ml-4"></div>
            </div>
            <div className="flex items-center gap-2 ml-auto px-4 md:px-6">
              <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
              <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
              <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="flex h-[calc(100vh-3.5rem)]">
          <div className="w-64 hidden md:block bg-background border-r">
            <div className="p-2 space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-10 bg-muted rounded animate-pulse"></div>
              ))}
            </div>
          </div>
          <main className="flex-1 overflow-auto">
            <div className="p-6 space-y-4">
              <div className="h-8 w-48 bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-64 bg-muted rounded animate-pulse"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-32 bg-muted rounded animate-pulse"></div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    }>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
