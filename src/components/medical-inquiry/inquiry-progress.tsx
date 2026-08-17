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
  { id: 1, key: 'personal', title: 'Personal Details', shortTitle: 'Personal', icon: User },
  { id: 2, key: 'medical', title: 'Medical Information', shortTitle: 'Medical', icon: Activity },
  { id: 3, key: 'reports', title: 'Medical Reports', shortTitle: 'Reports', icon: FileText },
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
  const progressPercent = Math.round(((currentStep - 1) / (STEPS.length - 1)) * 100)

  return (
    <div className="w-full mb-6 sm:mb-8">
      {/* Mobile Compact Progress Bar (< 640px) */}
      <div className="sm:hidden space-y-2">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
            <span className="h-5 w-5 rounded-full bg-sky-600 text-white flex items-center justify-center text-[10px] font-bold font-mono">
              {currentStep}
            </span>
            <span>{activeStepItem.title}</span>
          </div>
          <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px] tabular-nums">
            Step {currentStep} of {STEPS.length}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-sky-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.max(12, ((currentStep) / STEPS.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* Desktop & Tablet Stepper (>= 640px) */}
      <nav aria-label="Inquiry Progress" className="hidden sm:block">
        <ol className="grid grid-cols-4 items-center gap-2 sm:gap-4 relative">
          {STEPS.map((step, index) => {
            const isCompleted = currentStep > step.id
            const isCurrent = currentStep === step.id
            const isClickable = onStepClick && step.id <= Math.max(highestCompletedStep, currentStep)
            const StepIcon = step.icon

            return (
              <li key={step.id} className="relative">
                <button
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && onStepClick && onStepClick(step.id)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'group w-full flex flex-col items-center gap-2 p-2 rounded-lg text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600',
                    isClickable ? 'cursor-pointer' : 'cursor-default',
                    isCurrent && 'bg-sky-50/70 dark:bg-sky-950/30'
                  )}
                >
                  {/* Step Badge */}
                  <div
                    className={cn(
                      'relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold font-mono transition-all',
                      isCompleted
                        ? 'bg-sky-600 text-white shadow-sm ring-4 ring-sky-100 dark:ring-sky-950'
                        : isCurrent
                        ? 'bg-white dark:bg-slate-900 border-2 border-sky-600 text-sky-600 dark:text-sky-400 shadow-md ring-4 ring-sky-500/20'
                        : 'bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      <StepIcon className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>

                  {/* Step Label */}
                  <div className="flex flex-col">
                    <span
                      className={cn(
                        'text-xs font-semibold transition-colors',
                        isCurrent
                          ? 'text-sky-950 dark:text-sky-100'
                          : isCompleted
                          ? 'text-slate-800 dark:text-slate-200'
                          : 'text-slate-500 dark:text-slate-400'
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider font-mono">
                      Step {step.id}
                    </span>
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
