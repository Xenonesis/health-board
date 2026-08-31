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

      {/* Desktop Stepper with Glowing Active State */}
      <nav aria-label="Inquiry Progress" className="hidden sm:block">
        <ol className="grid grid-cols-4 gap-3">
          {STEPS.map((step) => {
            const isCompleted = step.id < currentStep
            const isCurrent = step.id === currentStep
            const isAccessible = step.id <= Math.max(currentStep, highestCompletedStep)
            const Icon = step.icon

            return (
              <li key={step.id}>
                <button
                  type="button"
                  disabled={!isAccessible || !onStepClick}
                  onClick={() => isAccessible && onStepClick?.(step.id)}
                  className={cn(
                    'w-full text-left p-3.5 rounded-[8px] border transition-all duration-200 flex items-center gap-3 relative overflow-hidden',
                    isCurrent && 'bg-card border-primary ring-2 ring-primary/20 shadow-md scale-[1.02]',
                    isCompleted && 'bg-card border-border/80 hover:border-emerald-500/40 hover:bg-emerald-500/5 hover:-translate-y-0.5 cursor-pointer shadow-xs',
                    !isCurrent && !isCompleted && 'bg-muted/30 border-border/60 opacity-60 cursor-not-allowed'
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {isCurrent && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-emerald-500" />
                  )}

                  <div
                    className={cn(
                      'h-8 w-8 rounded-[6px] flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-all shadow-xs',
                      isCurrent && 'bg-primary text-primary-foreground scale-105',
                      isCompleted && 'bg-emerald-500 text-white',
                      !isCurrent && !isCompleted && 'bg-muted text-muted-foreground'
                    )}
                  >
                    {isCompleted ? <Check className="h-4 w-4 stroke-[2.5]" /> : step.id}
                  </div>

                  <div className="min-w-0">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                      <span>Step 0{step.id}</span>
                      {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
                    </div>
                    <div className={cn(
                      "text-xs font-bold truncate",
                      isCurrent ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
                    )}>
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
