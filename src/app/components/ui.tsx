"use client";
import { clsx } from 'clsx'

export function Field({ label, children, className }: { label: string, children: React.ReactNode, className?: string }){
  return (
    <div className={clsx("space-y-1", className)}>
      <label className="label">{label}</label>
      {children}
    </div>
  )
}
