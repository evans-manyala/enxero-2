"use client";

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  Users,
  Ticket,
  Settings,
  LayoutDashboard,
  UserCircle,
} from 'lucide-react';
import { VMSProvider } from "@/context/vms-context";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

const navigation = [
  { name: 'Dashboard', href: '/workspace/vms', icon: LayoutDashboard },
  { name: 'Visitors', href: '/workspace/vms/visitors', icon: Users },
  { name: 'Passes', href: '/workspace/vms/passes', icon: Ticket },
  { name: 'Settings', href: '/workspace/vms/settings', icon: Settings },
];

export default function VMSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const _pathname = usePathname();
  const [_isAdmin] = useState(true);
  const [open, setOpen] = useState(false);

  return (
    <VMSProvider>
      <div className="flex h-full">
        <div className="flex-1 overflow-auto">
          {/* Command Palette */}
          <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Navigation">
                {navigation.map((item) => (
                  <CommandItem
                    key={item.href}
                    onSelect={() => {
                      setOpen(false);
                      window.location.href = item.href;
                    }}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.name}
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Quick Actions">
                <CommandItem>
                  <UserCircle className="mr-2 h-4 w-4" />
                  Register New Visitor
                </CommandItem>
                <CommandItem>
                  <Ticket className="mr-2 h-4 w-4" />
                  Generate New Pass
                </CommandItem>
                <CommandItem>
                  <Settings className="mr-2 h-4 w-4" />
                  VMS Settings
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </CommandDialog>

          {/* Page Content */}
          <div className="mx-auto max-w-full px-8 sm:px-10 lg:px-14">
            {children}
          </div>
        </div>
      </div>
    </VMSProvider>
  );
} 