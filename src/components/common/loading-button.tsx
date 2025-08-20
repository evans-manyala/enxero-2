import { Button } from '@/components/ui/unified';
import { Icons } from "@/components/icons";
import { ComponentPropsWithoutRef } from "react";

interface LoadingButtonProps extends ComponentPropsWithoutRef<typeof Button> {
  isLoading?: boolean;
  loadingText?: string;
}

export function LoadingButton({
  children,
  isLoading,
  loadingText = "Loading...",
  disabled,
  className,
  size = "default",
  variant = "default",
  ...props
}: LoadingButtonProps) {
  return (
    <Button 
      disabled={isLoading || disabled} 
      className={`text-white ${className || ''}`}
      size={size}
      variant={variant}
      {...props}
    >
      {isLoading && <Icons.spinner className="mr-2 h-3 w-3 animate-spin" />}
      {isLoading ? loadingText : children}
    </Button>
  );
} 