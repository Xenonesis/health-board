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
      {/* Mobile Compact Progress Bar */}
      <div className="sm:hidden space-y-2.5 bg-card p-3.5 rounded-[4px] border border-border shadow-none">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-[2px] bg-muted border border-border text-foreground">
              STEP {currentStep}/4
            </span>
            <span className="font-semibold text-foreground">{activeStepItem.title}</span>
          </div>
          <span className="font-mono text-[11px] font-medium text-muted-foreground">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <div className="h-1.5 w-full rounded-[2px] bg-muted overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out rounded-[2px]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Desktop Stepper (4px geometry) */}
      <nav aria-label="Inquiry Progress" className="hidden sm:block">
        <ol className="grid grid-cols-4 gap-3">
          {STEPS.map((step) => {
            const isCompleted = step.id < currentStep
            const isCurrent = step.id === currentStep
            const isAccessible = step.id <= Math.max(currentStep, highestCompletedStep)

            return (
              <li key={step.id}>
                <button
                  type="button"
                  disabled={!isAccessible || !onStepClick}
                  onClick={() => isAccessible && onStepClick?.(step.id)}
                  className={cn(
                    'w-full text-left p-3.5 rounded-[4px] border transition-colors flex items-center gap-3',
                    isCurrent && 'bg-card border-primary ring-1 ring-primary shadow-none',
                    isCompleted && 'bg-card border-border hover:bg-accent cursor-pointer',
                    !isCurrent && !isCompleted && 'bg-muted/40 border-border opacity-60 cursor-not-allowed'
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <div
                    className={cn(
                      'h-7 w-7 rounded-[2px] flex items-center justify-center font-mono text-xs font-medium shrink-0 transition-colors',
                      isCurrent && 'bg-primary text-primary-foreground',
                      isCompleted && 'bg-[#080808] text-white border border-[#080808]',
                      !isCurrent && !isCompleted && 'bg-muted text-muted-foreground'
                    )}
                  >
                    {isCompleted ? <Check className="h-3.5 w-3.5" /> : step.id}
                  </div>

                  <div className="min-w-0">
                    <div className="text-[10px] font-mono font-medium uppercase tracking-wider text-muted-foreground">
                      Step 0{step.id}
                    </div>
                    <div className="text-xs font-semibold text-foreground truncate">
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
