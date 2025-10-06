"use client";
import { clsx } from 'clsx'
import { Check } from 'lucide-react'

export interface Step {
  number: number
  title: string
  description: string
  status: 'active' | 'completed' | 'pending'
}

interface StepperProps {
  steps: Step[]
}

export function Stepper({ steps }: StepperProps) {
  return (
    <div className="flex flex-col gap-6">
      {steps.map((step, index) => (
        <div key={step.number} className="flex gap-4 items-start group">
          {/* Circle indicator with animation */}
          <div className={clsx(
            "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all duration-300",
            step.status === 'active' && "bg-blue-500 border-blue-500 shadow-lg shadow-blue-200 scale-110",
            step.status === 'completed' && "bg-green-500 border-green-500",
            step.status === 'pending' && "bg-gray-100 border-gray-300"
          )}>
            {step.status === 'completed' ? (
              <Check className="w-6 h-6 text-white" strokeWidth={3} />
            ) : (
              <div className={clsx(
                "w-6 h-6 rounded-full transition-all duration-300",
                step.status === 'active' && "bg-white animate-pulse",
                step.status === 'pending' && "bg-transparent"
              )} />
            )}
          </div>

          {/* Connector line */}
          {index < steps.length - 1 && (
            <div className={clsx(
              "absolute left-6 w-0.5 h-16 -bottom-10 transition-all duration-300",
              (step.status === 'completed' || step.status === 'active') ? "bg-blue-300" : "bg-gray-300"
            )} style={{ marginTop: '3rem' }} />
          )}

          {/* Text content with animation */}
          <div className="flex-1 transition-all duration-300">
            <h3 className={clsx(
              "text-base font-semibold transition-colors duration-300",
              step.status === 'active' && "text-gray-900",
              step.status === 'completed' && "text-green-600",
              step.status === 'pending' && "text-gray-400"
            )}>
              {step.title}
            </h3>
            <p className={clsx(
              "text-sm mt-1 transition-colors duration-300",
              step.status === 'active' && "text-gray-600",
              step.status === 'completed' && "text-gray-500",
              step.status === 'pending' && "text-gray-400"
            )}>
              {step.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
