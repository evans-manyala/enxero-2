"use client";

import Link from "next/link";
import { Button } from "@/components/ui/unified/Button";
import {
  Users,
  Shield,
  BarChart3,
  Building2,
  Calculator,
  Receipt,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 w-full h-full bg-grid-white/[0.02] -z-[1]" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse delay-700" />

      {/* Main container with max-width and centered content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="relative pt-16 pb-12 sm:pt-20 sm:pb-16">
          <div className="flex flex-col items-center space-y-6 text-center max-w-3xl mx-auto">
            <div className="space-y-4 animate-fade-in">
              <h1 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl lg:text-6xl animate-fade-in-up">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  VMS
                </span>
              </h1>
              <p className="mx-auto text-muted-foreground text-base sm:text-lg md:text-xl animate-fade-in-up delay-200 max-w-2xl">
                An all-in-one enterprise solution that combines visitor
                management, employee tracking, and financial operations. From
                secure check-ins to payroll processing, accounting, and advanced
                analytics - streamline your entire workplace management in one
                powerful platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up delay-300">
              <Link href="/login/step1" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto transition-all hover:scale-105 hover:shadow-lg text-white"
                >
                  Login
                </Button>
              </Link>
              <Link href="/register/step1" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto transition-all hover:scale-105 hover:shadow-lg bg-primary hover:bg-primary/90 text-white"
                >
                  Register Now
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="relative py-16 sm:py-20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-transparent blur-xl -z-10" />
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80 mb-3">
              Core Modules
            </h2>
            <p className="text-muted-foreground text-base">
              Comprehensive solutions for modern workplace management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            <FeatureCard
              icon={<Users className="h-7 w-7" />}
              title="Visitor Management"
              description="Streamlined visitor registration with digital forms, quick check-in/out, and comprehensive visitor history tracking."
            />
            <FeatureCard
              icon={<Shield className="h-7 w-7" />}
              title="Access Control"
              description="Enhanced security with real-time access monitoring, authorization levels, and security event logging."
            />
            <FeatureCard
              icon={<Building2 className="h-7 w-7" />}
              title="Employee Management"
              description="Complete employee directory with role-based access control and department organization."
            />
            <FeatureCard
              icon={<Calculator className="h-7 w-7" />}
              title="Payroll Management"
              description="Efficient payslip generation, salary management, and payment history tracking."
            />
            <FeatureCard
              icon={<Receipt className="h-7 w-7" />}
              title="Accounting"
              description="Comprehensive financial management with invoice tracking, expense monitoring, and tax management."
            />
            <FeatureCard
              icon={<BarChart3 className="h-7 w-7" />}
              title="Analytics"
              description="Data-driven insights with comprehensive reporting and analytics dashboard."
            />
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-12 sm:py-16">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-background to-background p-6 sm:p-8 text-center shadow-lg">
            <div className="absolute inset-0 bg-grid-white/[0.02]" />
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-xl sm:text-2xl font-medium mb-3">Ready to Get Started?</h2>
              <p className="text-muted-foreground text-base mb-6">
                Join thousands of businesses already using VMS to streamline their operations.
              </p>
              <Link href="/register/step1">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  Start Free Trial
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="relative group h-full">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-primary/60 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-xy"></div>
      <div className="relative p-5 sm:p-6 bg-background rounded-lg border border-border h-full flex flex-col">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            {icon}
          </div>
          <h3 className="text-lg font-medium">{title}</h3>
        </div>
        <p className="text-muted-foreground text-sm flex-grow">{description}</p>
      </div>
    </div>
  );
}
