import { ReactNode } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/unified';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  description?: ReactNode;
  footer?: ReactNode;
  step?: number;
  totalSteps?: number;
}

export function AuthLayout({
  children,
  title,
  description,
  footer,
  step,
  totalSteps,
}: AuthLayoutProps) {
  return (
    <div className="w-full flex flex-col items-center my-8">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1">
          {step && totalSteps && (
            <div className="text-sm text-muted-foreground mb-2">
              Step {step} of {totalSteps}
            </div>
          )}
          <CardTitle className="text-xl">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
        {footer && <CardFooter className="flex flex-col gap-4">{footer}</CardFooter>}
      </Card>
    </div>
  );
} 