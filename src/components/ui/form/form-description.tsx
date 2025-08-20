"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useFormField } from "./form-field"

const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p">
>(({ className, ...props }, ref) => {
  const { formDescriptionId } = useFormField()

  return (
    <p
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="form-description"
      id={formDescriptionId}
      ref={ref}
      {...props}
    />
  )
})

FormDescription.displayName = "FormDescription"

export { FormDescription } 