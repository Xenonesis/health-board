'use client'

import * as React from 'react'
import { Check, User, Activity, FileText, CheckSquare } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface StepItem {
  id: number
  key: string
  title: string
  shortTitle: string
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>
}

export const STEPS: StepItem[] = [
  { id: 1, key: 'personal', title: 'Personal & Contact', shortTitle: 'Personal', icon: User },
  { id: 2, key: 'medical', title: 'Medical Diagnosis', shortTitle: 'Medical', icon: Activity },
  { id: 3, key: 'reports', title: 'Medical Scans & Reports', shortTitle: 'Reports', icon: FileText },
  { id: 4, key: 'review', title: 'Review & Submit', shortTitle: 'Review', icon: CheckSquare },
]

interface InquiryProgressProps {
  currentStep: number
  onStepClick?: (step: number) => void
  highestCompletedStep?: number
}

export function InquiryProgress({
  currentStep,
  onStepClick,
  highestCompletedStep = 1,
}: InquiryProgressProps) {
  const activeStepItem = STEPS.find((s) => s.id === currentStep) || STEPS[0]
  const progressPercent = ((currentStep - 1) / (STEPS.length - 1)) * 100

  return (
    <div className="w-full mb-8 sm:mb-10">
      {/* Mobile Compact Progress Bar (< 640px) */}
      <div className="sm:hidden space-y-2.5 bg-card p-3.5 rounded-2xl border border-border shadow-subtle">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-secondary text-primary border border-border">
              STEP {currentStep}/4
            </span>
            <span className="font-bold text-foreground">{activeStepItem.title}</span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-muted-foreground">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Desktop & Tablet Stepper (>= 640px) */}
      <nav aria-label="Inquiry Progress" className="hidden sm:block">
        <ol className="grid grid-cols-4 gap-3">
          {STEPS.map((step) => {
            const isCompleted = step.id < currentStep
            const isCurrent = step.id === currentStep
            const isAccessible = step.id <= Math.max(currentStep, highestCompletedStep)
            const StepIcon = step.icon

            return (
              <li key={step.id}>
                <button
                  type="button"
                  disabled={!isAccessible || !onStepClick}
                  onClick={() => isAccessible && onStepClick?.(step.id)}
                  className={cn(
                    'w-full text-left p-3.5 rounded-2xl border transition-colors flex items-center gap-3',
                    isCurrent && 'bg-card border-primary ring-1 ring-primary shadow-subtle',
                    isCompleted && 'bg-card border-border hover:bg-secondary cursor-pointer',
                    !isCurrent && !isCompleted && 'bg-secondary/40 border-border opacity-70 cursor-not-allowed'
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <div
                    className={cn(
                      'h-8 w-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-colors',
                      isCurrent && 'bg-primary text-primary-foreground shadow-coral',
                      isCompleted && 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800',
                      !isCurrent && !isCompleted && 'bg-secondary text-muted-foreground'
                    )}
                  >
                    {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : step.id}
                  </div>

                  <div className="min-w-0">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                      Step 0{step.id}
                    </div>
                    <div className="text-xs font-bold text-foreground truncate">
                      {step.shortTitle}
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}
