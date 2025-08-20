"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cn } from "@/lib/utils"
import { useFormField } from "./form-field"

const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, children, ...props }, ref) => {
  const { error, formItemId } = useFormField()

  return (
    <LabelPrimitive.Root
      className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 data-[error=true]:text-destructive-foreground", className)}
      data-error={!!error}
      data-slot="form-label"
      htmlFor={formItemId}
      ref={ref}
      {...props}
    >
      {children}
    </LabelPrimitive.Root>
  )
})

FormLabel.displayName = "FormLabel"

export { FormLabel } 