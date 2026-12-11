import * as React from "react"
import { cn } from "@/lib/utils/utils"

interface FieldProps {
  label: string
  /** Pass the control's id so the label is programmatically associated. */
  htmlFor: string
  hint?: string
  error?: string
  /** Shown in the label row, e.g. an AI button or a character count. */
  action?: React.ReactNode
  optional?: boolean
  className?: string
  children: React.ReactNode
}

/** Label + control + hint/error, one consistent shape for every form. */
export function Field({ label, htmlFor, hint, error, action, optional, className, children }: FieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex min-h-6 items-end justify-between gap-3">
        <label htmlFor={htmlFor} className="text-[13px] font-medium text-foreground">
          {label}
          {optional && <span className="ml-1.5 font-normal text-muted-foreground">optional</span>}
        </label>
        {action}
      </div>
      {children}
      {error ? (
        <p role="alert" className="text-[13px] text-destructive">{error}</p>
      ) : hint ? (
        <p className="text-[13px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}
