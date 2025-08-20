"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useFormField } from "./form-field"

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p">
>(({ className, children, ...props }, ref) => {
  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? "") : children

  if (!body) {
    return null
  }

  return (
    <p
      className={cn("text-destructive-foreground text-sm", className)}
      data-slot="form-message"
      id={formMessageId}
      ref={ref}
      {...props}
    >
      {body}
    </p>
  )
})

FormMessage.displayName = "FormMessage"

export { FormMessage } 