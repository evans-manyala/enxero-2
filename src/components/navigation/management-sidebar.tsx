"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from '@/components/ui/unified';
import {
  Users,
  Shield,
  CreditCard,
  Lock,
  ChevronRight,
  Ticket,
  FileText,
  LayoutDashboard,
  Home,
  Activity,
  Monitor,
  Zap,
  AlertTriangle,
  BookOpen,
  FilePlus,
  Folder,
  BarChart3,
  AlertCircle,
  CheckCircle,
  Filter,
  TrendingUp,
  Database,
  Download,
  Trash2,
  Crown,
  DollarSign,
  Receipt,
  PieChart,
  Calendar,
} from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useState } from "react";
import { Suspense } from "react";
import { DocumentationNavSection } from "./documentation-nav-section";
import { useFrontendRBACStore } from '@/store/frontend-rbac-store';

interface ManagementNavigationItem {
  title: string;
  icon: LucideIcon;
  href?: string;
  defaultExpanded?: boolean;
  requiredPermission?: string;
  requiredRole?: string;
  items?: {
    href: string;
    icon: LucideIcon;
    label: string;
    badge?: string;
    badgeColor?: string;
    requiredPermission?: string;
    requiredRole?: string;
  }[];
}

interface ManagementNavLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
  badge?: string;
  badgeColor?: string;
  requiredPermission?: string;
  requiredRole?: string;
}

function ManagementNavLinkContent({
  href,
  icon: Icon,
  label,
  isActive,
  onClick,
  className,
  badge,
  badgeColor = "bg-blue-100 text-blue-800",
  requiredPermission,
  requiredRole,
}: ManagementNavLinkProps) {
  const { hasPermission, hasRole } = useFrontendRBACStore();
  const _pathname = usePathname();
  const searchParams = useSearchParams();
  
  // Check if user has required permission/role
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return null;
  }
  
  if (requiredRole && !hasRole(requiredRole)) {
    return null;
  }
  
  // Check if this link is active by comparing pathname and query parameters
  const isCurrentPath = isActive ?? (() => {
    // Check if we're on the client side
    if (typeof window === 'undefined') return false;
    
    const currentUrl = new URL(href, window.location.origin);
    const currentPathname = currentUrl.pathname;
    const currentQuery = currentUrl.search;
    
    // Check if pathname matches
    if (_pathname !== currentPathname) return false;
    
    // If href has query parameters, check if they match current search params
    if (currentQuery) {
      const currentParams = new URLSearchParams(currentQuery);
      const currentSearchParams = new URLSearchParams(searchParams.toString());
      
      // Check if all query parameters in href match current search params
      for (const [key, value] of currentParams.entries()) {
        if (currentSearchParams.get(key) !== value) return false;
      }
      return true;
    }
    
    // If href has no query parameters, check if current search params are empty
    return searchParams.toString() === '';
  })();

  // Preserve dev parameter in development
  const isDevelopment = process.env.NODE_ENV === 'development';
  const hasDevParam = searchParams.get('dev') === 'true';
  const finalHref = isDevelopment && hasDevParam ? `${href}?dev=true` : href;

  return (
    <Link
      href={finalHref}
      onClick={onClick}
      className={cn(
        "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-all hover:bg-green-50 hover:text-green-700",
        isCurrentPath ? "bg-green-500/10 text-green-500" : "transparent",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Icon className="h-4 w-4" />
        <span className="font-medium">{label}</span>
      </div>
      {badge && (
        <span className={cn("rounded-full px-2 py-1 text-xs font-medium", badgeColor)}>
          {badge}
        </span>
      )}
    </Link>
  );
}

export function ManagementNavLink(props: ManagementNavLinkProps) {
  return (
    <Suspense fallback={<div className="flex items-center justify-between rounded-lg px-3 py-2 text-sm animate-pulse bg-muted h-10 w-full" />}>
      <ManagementNavLinkContent {...props} />
    </Suspense>
  );
}

interface ManagementNavSectionProps {
  title: string;
  icon: LucideIcon;
  items?: {
    href: string;
    icon: LucideIcon;
    label: string;
    badge?: string;
    badgeColor?: string;
    requiredPermission?: string;
    requiredRole?: string;
  }[];
  href?: string;
  isActive?: boolean;
  onClick?: () => void;
  onItemClick?: () => void;
  defaultExpanded?: boolean;
  requiredPermission?: string;
  requiredRole?: string;
}

function ManagementNavSectionContent({
  title,
  icon: Icon,
  items,
  href,
  isActive,
  onClick,
  onItemClick,
  defaultExpanded = false,
  requiredPermission,
  requiredRole,
}: ManagementNavSectionProps) {
  const { hasPermission, hasRole } = useFrontendRBACStore();
  const _pathname = usePathname();
  const searchParams = useSearchParams();
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  // Check if user has required permission/role for this section
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return null;
  }
  
  if (requiredRole && !hasRole(requiredRole)) {
    return null;
  }
  
  // Preserve dev parameter in development
  const isDevelopment = process.env.NODE_ENV === 'development';
  const hasDevParam = searchParams.get('dev') === 'true';
  const finalHref = href && isDevelopment && hasDevParam ? `${href}?dev=true` : href;

  const handleToggle = () => {
    if (items) {
      setIsExpanded(!isExpanded);
    }
    if (onClick) {
      onClick();
    }
  };

  return (
    <div className="space-y-1">
      {items ? (
        <>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-between hover:bg-green-50 hover:text-green-700",
              isActive && "text-green-500"
            )}
            onClick={handleToggle}
          >
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4" />
              <span className="font-medium">{title}</span>
            </div>
            <ChevronRight
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                isExpanded && "rotate-90"
              )}
            />
          </Button>
          {isExpanded && (
            <div className="ml-4 space-y-1">
              {items.map((item) => (
                <ManagementNavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  badge={item.badge}
                  badgeColor={item.badgeColor}
                  requiredPermission={item.requiredPermission}
                  requiredRole={item.requiredRole}
                  onClick={onItemClick}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <ManagementNavLink
          href={finalHref || "#"}
          icon={Icon}
          label={title}
          isActive={isActive}
          onClick={onClick}
          requiredPermission={requiredPermission}
          requiredRole={requiredRole}
        />
      )}
    </div>
  );
}

export function ManagementNavSection(props: ManagementNavSectionProps) {
  return (
    <Suspense fallback={<div className="space-y-1 animate-pulse bg-muted h-10 w-full rounded" />}>
      <ManagementNavSectionContent {...props} />
    </Suspense>
  );
}

export function ManagementSidebar() {
  const router = useRouter();
  const _pathname = usePathname();
  const { hasPermission, hasRole } = useFrontendRBACStore();

  const _handleClick = async (path: string) => {
    try {
      router.push(path);
    } catch {
      console.error("Error navigating");
    }
  };

  // Filter navigation items based on permissions
  const filteredNavigationItems = managementNavigationItems.filter(item => {
    // Check if user has required permission for this section
    if (item.requiredPermission && !hasPermission(item.requiredPermission)) {
      return false;
    }
    
    // Check if user has required role for this section
    if (item.requiredRole && !hasRole(item.requiredRole)) {
      return false;
    }
    
    return true;
  });

  return (
    <div className="h-[calc(100vh-4rem)] overflow-y-auto border-r bg-muted/30">
      <div className="space-y-4 p-4">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 px-3 py-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-semibold text-lg">Management</span>
          </div>
          <p className="px-3 text-xs text-muted-foreground">
            System administration and monitoring
          </p>
        </div>

        {/* Navigation Items */}
        {filteredNavigationItems.filter(item => item.title !== "Documentation").map((item) => (
          <ManagementNavSection
            key={item.title}
            title={item.title}
            icon={item.icon}
            items={item.items}
            href={item.href}
            isActive={_pathname === item.href || (item.items?.some((subItem) => _pathname === subItem.href))}
            onClick={item.items ? undefined : () => item.href && _handleClick(item.href)}
            defaultExpanded={item.defaultExpanded}
            requiredPermission={item.requiredPermission}
            requiredRole={item.requiredRole}
          />
        ))}
        
        {/* Documentation Section with Dynamic Folders */}
        <DocumentationNavSection />

        {/* Workspace Link */}
        <div className="mt-8 pt-4 border-t">
          <ManagementNavLink
            href="/workspace/dashboard"
            icon={Home}
            label="Switch to Workspace"
            className="text-muted-foreground hover:text-foreground"
          />
        </div>
      </div>
    </div>
  );
}

export const managementNavigationItems: ManagementNavigationItem[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/management",
    defaultExpanded: true,
  },
  {
    title: "System Overview",
    icon: Activity,
    requiredPermission: "admin:system",
    items: [
      { href: "/management/overview", icon: Monitor, label: "Frontend Health" },
      { href: "/management/overview/performance", icon: Zap, label: "Performance", badge: "Good", badgeColor: "bg-green-100 text-green-800" },
      { href: "/management/overview/user-experience", icon: Users, label: "User Experience" },
      { href: "/management/overview/errors", icon: AlertTriangle, label: "Client Errors", badge: "3", badgeColor: "bg-red-100 text-red-800" },
      { href: "/management/overview/realtime", icon: Activity, label: "Real-time Users" },
      { href: "/management/overview/analytics", icon: TrendingUp, label: "User Analytics" },
      
                   { href: "/management/overview/features", icon: BarChart3, label: "Feature Usage" },
    ],
  },
  {
    title: "User Management",
    icon: Users,
    requiredPermission: "manage:users",
    items: [
      { href: "/management/users", icon: Users, label: "Company Details" },
      { href: "/management/users/company-owners", icon: Crown, label: "Company Owners" },
      { href: "/management/users/company-users", icon: Users, label: "Company Users" },
      { href: "/management/users/roles", icon: Shield, label: "User Roles" },
      { href: "/management/users/permissions", icon: Lock, label: "Permissions" },
      { href: "/management/users/activity", icon: Activity, label: "Activity Logs" },
    ],
  },
  {
    title: "Documentation",
    icon: BookOpen,
    items: [
      { href: "/management/documentation", icon: FileText, label: "All Documents" },
      { href: "/management/documentation/templates", icon: FilePlus, label: "Templates" },
      { href: "/management/documentation/categories", icon: Folder, label: "Categories" },
      { href: "/management/documentation/analytics", icon: BarChart3, label: "Analytics" },
    ],
  },
  {
    title: "Ticket Management",
    icon: Ticket,
    requiredPermission: "manage:tickets",
    items: [
      { href: "/management/tickets", icon: Ticket, label: "All Tickets" },
      { href: "/management/tickets/open", icon: AlertCircle, label: "Open Tickets", badge: "12", badgeColor: "bg-red-100 text-red-800" },
      { href: "/management/tickets/resolved", icon: CheckCircle, label: "Resolved" },
      { href: "/management/tickets/categories", icon: Filter, label: "Categories" },
      { href: "/management/tickets/analytics", icon: TrendingUp, label: "Analytics" },
    ],
  },
  {
    title: "Payment & Subscription",
    icon: DollarSign,
    items: [
                    { href: "/management/payment&subscription/dashboard", icon: PieChart, label: "Revenue Dashboard" },
                    { href: "/management/payment&subscription/subsctiptions", icon: CreditCard, label: "Company Subscriptions", badge: "Active", badgeColor: "bg-green-100 text-green-800" },
                    { href: "/management/payment&subscription/payments", icon: Receipt, label: "Payment Tracking", badge: "3", badgeColor: "bg-yellow-100 text-yellow-800" },
                    { href: "/management/payment&subscription/integrations", icon: BarChart3, label: "Integrations" },
                    { href: "/management/payment&subscription/invoices", icon: Calendar, label: "Invoices" },
    ],
  },
  {
    title: "Data Management",
    icon: Database,
    requiredPermission: "admin:system",
    items: [
      { href: "/management/data/backup&restore", icon: Download, label: "Backup and Restore" },
      { href: "/management/data/export", icon: Download, label: "Export Data" },
      { href: "/management/data/cleanup", icon: Trash2, label: "Data Cleanup" },
    ],
  },

]; 