"use client";

import { ReactNode, useState, Suspense } from 'react';
import { useAuth } from '@/context/auth-context-unified';
import { Button } from '@/components/ui/unified';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Menu, LogOut, User, Settings, Bell, CheckSquare, Circle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { ModeToggle } from "@/components/mode-toggle";
import { Logo } from "@/components/ui/logo";
import { ManagementSidebar } from '@/components/navigation/management-sidebar';

interface ManagementLayoutProps {
  children: ReactNode;
}

function ManagementLayoutContent({ children }: ManagementLayoutProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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
                      <span className="text-sm font-medium">{user?.firstName} {user?.lastName}</span>
                      <span className="text-xs text-muted-foreground">
                        {user?.email}
                      </span>
                    </div>
                  </div>
                  <ScrollArea className="flex-1">
                    <nav className="flex flex-col gap-1 py-2">
                      <ManagementSidebar />
                    </nav>
                  </ScrollArea>
                </div>
              </SheetContent>
            </Sheet>
            <div className="hidden md:inline-flex items-center gap-2 text-xl font-semibold ml-4">
              <Logo />
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end px-4 md:px-6">
            <div className="flex items-center gap-2">
              <ModeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <CheckSquare className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-medium text-white flex items-center justify-center">
                      3
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80" align="end">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Tasks</p>
                      <Button variant="ghost" size="sm" className="h-8 px-2">
                        View All
                      </Button>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="max-h-[300px] overflow-y-auto">
                    <div className="flex items-start gap-3 p-2 hover:bg-accent cursor-pointer">
                      <Circle className="h-4 w-4 mt-1 text-yellow-500 fill-yellow-500" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Complete monthly security report</p>
                        <p className="text-xs text-muted-foreground">Due in 2 days</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-2 hover:bg-accent cursor-pointer">
                      <Circle className="h-4 w-4 mt-1 text-green-500 fill-green-500" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Schedule worker training session</p>
                        <p className="text-xs text-muted-foreground">Due today</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-2 hover:bg-accent cursor-pointer">
                      <Circle className="h-4 w-4 mt-1 text-blue-500 fill-blue-500" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Update access control system</p>
                        <p className="text-xs text-muted-foreground">Due in 1 week</p>
                      </div>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer">
                    <CheckSquare className="mr-2 h-4 w-4" />
                    <span>Create New Task</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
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
        </div>
      </header>

      {/* Main Content with Sidebar */}
      <div className="flex h-[calc(100vh-3.5rem)]">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 flex-col bg-background border-r">
          <div className="flex-1 overflow-y-auto">
            <ManagementSidebar />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function ManagementLayout({ children }: ManagementLayoutProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background">
        <div className="w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-14 items-center">
            <div className="flex items-center px-4 md:px-6">
              <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-32 bg-muted rounded animate-pulse ml-4"></div>
            </div>
            <div className="flex flex-1 items-center justify-end px-4 md:px-6">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
                <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
                <div className="h-8 w-8 bg-muted rounded animate-pulse"></div>
              </div>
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
          <main className="flex-1 overflow-auto p-6">
            <div className="space-y-4">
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
      <ManagementLayoutContent>{children}</ManagementLayoutContent>
    </Suspense>
  );
} 