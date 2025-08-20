"use client";

import { useTheme } from "next-themes";
import { LandingNav } from "@/components/navigation/landing-nav";
import { LandingFooter } from "@/components/navigation/landing-footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme: _theme } = useTheme();

  return (
    <div className="relative flex min-h-screen flex-col">
      <LandingNav />
      <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <div className="w-full max-w-2xl px-4">
          {children}
        </div>
      </div>
      <LandingFooter />
    </div>
  );
}
