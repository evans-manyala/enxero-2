"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from '@/components/ui/unified';
import { Users, Building2, Settings, UserPlus, Shield, Building, Palette, CreditCard, Lock, HelpCircle, ChevronRight, ShieldHalfIcon, Ticket, Calendar, Layout, FormInput, GitBranch, FileText, LayoutDashboard, Settings as SettingsIcon, MapPin, Route, Bell, Play, AlertTriangle, BarChart3, CheckCircle,  } from 'lucide-react';
import { LucideIcon } from "lucide-react";
import { Suspense } from "react";

interface NavLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

function NavLinkContent({
  href, icon: Icon, label, isActive, onClick, className, ..._props
}: NavLinkProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isCurrentPath = isActive ?? pathname === href;
  const isVMSLink = href.startsWith('/vms');

  // Preserve dev parameter in development
  const isDevelopment = process.env.NODE_ENV === 'development';
  const hasDevParam = searchParams.get('dev') === 'true';
  const finalHref = isDevelopment && hasDevParam ? `${href}?dev=true` : href;

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick();
    }
    
    if (isVMSLink) {
      try {
        e.preventDefault();
      } catch {
        // If VMS context is not available, fall back to normal navigation
      }
    }
  };

  return (
    <Link
      href={finalHref}
      onClick={handleClick}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent",
        isCurrentPath ? "" : "transparent",
        className
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="font-medium">{label}</span>
    </Link>
  );
}

export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm animate-pulse bg-muted h-10 w-full" />}>
      <NavLinkContent {...props} />
    </Suspense>
  );
}

interface NavSectionProps {
  title: string;
  icon: LucideIcon;
  items?: {
    href: string;
    icon: LucideIcon;
    label: string;
  }[];
  href?: string;
  isActive?: boolean;
  onClick?: () => void;
  onItemClick?: () => void;
}

function NavSectionContent({
  title, icon: Icon, items, href, isActive, onClick, onItemClick, ..._props
}: NavSectionProps) {
  const _pathname = usePathname();
  const searchParams = useSearchParams();
  
  // Preserve dev parameter in development
  const isDevelopment = process.env.NODE_ENV === 'development';
  const hasDevParam = searchParams.get('dev') === 'true';
  const finalHref = href && isDevelopment && hasDevParam ? `${href}?dev=true` : href;

  return (
    <div className="space-y-1">
      {items ? (
        <>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-between hover:bg-green-50 hover:text-[#22c55e]",
              isActive && "text-[#22c55e]"
            )}
            onClick={onClick}
          >
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4" />
              <span className="font-medium">{title}</span>
            </div>
            <ChevronRight
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                isActive && "rotate-90"
              )}
            />
          </Button>
          {isActive && (
            <div className="ml-4 space-y-1">
              {items.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  onClick={onItemClick}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <NavLink
          href={finalHref || "#"}
          icon={Icon}
          label={title}
          isActive={isActive}
          onClick={onClick}
        />
      )}
    </div>
  );
}

export function NavSection(props: NavSectionProps) {
  return (
    <Suspense fallback={<div className="space-y-1 animate-pulse bg-muted h-10 w-full rounded" />}>
      <NavSectionContent {...props} />
    </Suspense>
  );
}

export function NavLinks() {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = async (path: string) => {
    try {
      router.push(path);
    } catch {
      console.error("Error navigating");
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="space-y-4 p-4">
        {navigationItems.map((item) => (
          <NavSection
            key={item.title}
            title={item.title}
            icon={item.icon}
            items={item.items}
            href={item.href}
            isActive={pathname === item.href || (item.items?.some((subItem) => pathname === subItem.href))}
            onClick={() => item.href && handleClick(item.href)}
          />
        ))}
      </div>
    </div>
  );
}

export const navigationItems = [
  {
    title: "Management",
    icon: SettingsIcon,
    href: "/management",
  },
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/workspace/dashboard",
  },
  {
    title: "Manage Properties",
    icon: Building2,
    items: [
      { href: "/workspace/property-management", icon: Building2, label: "Properties" },
      { href: "/workspace/property-management/tenants", icon: Users, label: "Tenants" },
      { href: "/workspace/property-management/settings", icon: Settings, label: "Settings" },
    ],
  },
  {
    title: "Manage Visitors",
    icon: Users,
    items: [
      { href: "/workspace/vms/visitors", icon: Users, label: "Visitors" },
      { href: "/workspace/vms/passes", icon: Ticket, label: "Passes" },
      { href: "/workspace/vms/settings", icon: Settings, label: "Settings" },
    ],
  },
  {
    title: "Manage Workers",
    icon: Users,
    items: [
      { href: "/workspace/workers/addworker", icon: Users, label: "Workers" },
      { href: "/workspace/workers/schedules", icon: Calendar, label: "Schedules" },
      { href: "/workspace/workers/settings", icon: Settings, label: "Settings" },
    ],
  },
  {
    title: "Track Patrols",
    icon: ShieldHalfIcon,
    items: [
      { href: "/workspace/patrols/dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/workspace/patrols/checkpoints", icon: MapPin, label: "Checkpoints" },
      { href: "/workspace/patrols/routes", icon: Route, label: "Routes" },
      { href: "/workspace/patrols/alerts", icon: Bell, label: "Alerts" },
      { href: "/workspace/patrols/active", icon: Play, label: "Active Patrol" },
      { href: "/workspace/patrols/incidents", icon: AlertTriangle, label: "Incidents" },
      { href: "/workspace/patrols/analytics", icon: BarChart3, label: "Analytics" },
      { href: "/workspace/patrols/reports", icon: FileText, label: "Reports" },
      { href: "/workspace/patrols/patrol-reports", icon: FileText, label: "Patrol Reports" },
      { href: "/workspace/patrols/complete-rounds", icon: CheckCircle, label: "Complete Rounds" },
    ],
  },
  {
    title: "Studio",
    icon: Layout,
    items: [
      { href: "/workspace/studio/design-reports", icon: FileText, label: "Design Reports" },
      { href: "/workspace/studio/create-form/forms", icon: FormInput, label: "Create Form" },
      { href: "/workspace/studio/set-workflow", icon: GitBranch, label: "Set Workflow" },
    ],
  },
  {
    title: "Help",
    icon: HelpCircle,
    items: [
      { href: "/workspace/settings/help", icon: HelpCircle, label: "Help" },
      { href: "/workspace/help/tickets", icon: Ticket, label: "Tickets" },
      { href: "/workspace/help/documentation", icon: FileText, label: "Documentation" },
      { href: "/workspace/help/FAQ", icon: HelpCircle, label: "FAQ" },
      { href: "/workspace/help/contact-support", icon: Users, label: "Contact Support" },
    ],
  },
  {
    title: "Settings",
    icon: Settings,
    items: [
      { href: "/workspace/settings/manage-plan", icon: CreditCard, label: "Manage Plan" },
      { href: "/workspace/settings/company", icon: Building, label: "Company" },
      { href: "/workspace/settings/theme", icon: Palette, label: "Theme" },
      { href: "/workspace/settings/payments", icon: CreditCard, label: "Payments" },
      { href: "/workspace/settings/security", icon: Lock, label: "Security" },
      { href: "/workspace/settings/journals", icon: FileText, label: "Journals" },
      { href: "/workspace/users", icon: UserPlus, label: "Users" },
      { href: "/workspace/users/roles", icon: Shield, label: "User Roles" },
      { href: "/workspace/users/permissions", icon: Settings, label: "User Permissions" },
    ],
  },
];
