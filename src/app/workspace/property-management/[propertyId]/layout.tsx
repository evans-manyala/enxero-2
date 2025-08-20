"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Building2, Users, Key, LayoutDashboard, LucideIcon, Ruler, Blocks, Car } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

interface PropertyNavLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
}

function PropertyNavLink({ href, icon: Icon, label, isActive }: PropertyNavLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        "dark:hover:bg-accent/80 dark:hover:text-accent-foreground/90",
        isActive 
          ? "bg-green-500/10 text-green-500 border-green-500/20 border" 
          : "text-muted-foreground dark:text-muted-foreground/90"
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

export default function PropertyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { propertyId: string };
}) {
  const pathname = usePathname();
  const propertyId = params.propertyId;

  const navItems = [
    { href: `/workspace/property-management/${propertyId}?dev=true`, icon: LayoutDashboard, label: "Details" },
    { href: `/workspace/property-management/${propertyId}/planimetry?dev=true`, icon: Ruler, label: "Planimetry" },
    { href: `/workspace/property-management/${propertyId}/blocks?dev=true`, icon: Blocks, label: "Blocks" },
    { href: `/workspace/property-management/${propertyId}/units?dev=true`, icon: Building2, label: "Units" },
    { href: `/workspace/property-management/${propertyId}/parking?dev=true`, icon: Car, label: "Parking" },
    { href: `/workspace/property-management/${propertyId}/residents?dev=true`, icon: Users, label: "Residents" },
    { href: `/workspace/property-management/${propertyId}/access-controls?dev=true`, icon: Key, label: "Access Control" },
  ];

  // Get the current section from the pathname
  const pathParts = pathname.split('/');
  const isUnitProfile = pathParts.includes('units') && pathParts.length > pathParts.indexOf('units') + 1;
  const unitId = isUnitProfile ? pathParts[pathParts.length - 1] : null;
  
  // Find the current nav item by comparing pathname without query params
  const currentNavItem = navItems.find(item => {
    const itemPath = item.href.split('?')[0];
    return pathname === itemPath;
  });
  const currentLabel = currentNavItem?.label || 'Details';

  // Build breadcrumb items
  const breadcrumbItems = [
    {
      label: "Property Details",
      href: "", // Empty href makes it non-clickable
    }
  ];

  if (isUnitProfile) {
    breadcrumbItems.push(
      {
        label: "Units",
        href: `/workspace/property-management/${propertyId}/units?dev=true`,
      },
      {
        label: `Unit ${unitId}`,
        href: pathname,
      }
    );
  } else if (pathname !== `/workspace/property-management/${propertyId}`) {
    // Add current section breadcrumb if not on the main property page
    breadcrumbItems.push({
      label: currentLabel,
      href: pathname,
    });
  }

  return (
    <div className="space-y-6 pb-6">
      {/* Header Section with Breadcrumbs */}
      <div className="px-6 py-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 dark:border-border/40">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      {/* Navigation Tabs - Hide when viewing unit profile */}
      {!isUnitProfile && (
        <div className="px-6">
          <div className="flex items-center space-x-4 border-b pb-4 overflow-x-auto dark:border-border/40">
            <div className="flex space-x-4 min-w-max">
              {navItems.map((item) => {
                // Remove query parameters from href for comparison
                const hrefPath = item.href.split('?')[0];
                const isActive = pathname === hrefPath;
                
                return (
                  <PropertyNavLink
                    key={item.href}
                    href={item.href}
                    icon={item.icon}
                    label={item.label}
                    isActive={isActive}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="px-6">
        {children}
      </div>
    </div>
  );
} 