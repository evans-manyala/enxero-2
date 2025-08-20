"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { useFormField } from "./form-field"

const FormControl = React.forwardRef<
  React.ElementRef<typeof Slot>,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
  const { error, formDescriptionId, formItemId, formMessageId } = useFormField()

  return (
    <Slot
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      data-slot="form-control"
      id={formItemId}
      ref={ref}
      {...props}
    />
  )
})

FormControl.displayName = "FormControl"

export { FormControl } 