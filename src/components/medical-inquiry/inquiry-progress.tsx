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

  return (
    <div className="w-full mb-8 sm:mb-10">
      {/* Mobile Compact Progress Bar (< 640px) */}
      <div className="sm:hidden space-y-2.5 bg-white dark:bg-[#1F1B16] p-3.5 rounded-2xl border border-[#EFECE6] dark:border-white/10 shadow-subtle">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-bold text-[#1E1A14] dark:text-[#F4F0E8]">
            <span className="h-6 w-6 rounded-full bg-[#E85D42] text-white flex items-center justify-center text-[11px] font-bold font-mono">
              0{currentStep}
            </span>
            <span>{activeStepItem.title}</span>
          </div>
          <span className="text-[#6E675F] dark:text-[#A69E94] font-mono text-[11px] tabular-nums">
            Step {currentStep} of {STEPS.length}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#F2EFE9] dark:bg-black/30 overflow-hidden">
          <div
            className="h-full bg-[#E85D42] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.max(15, (currentStep / STEPS.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* Desktop & Tablet Stepper (>= 640px) */}
      <nav aria-label="Inquiry Progress" className="hidden sm:block">
        <ol className="grid grid-cols-4 items-center gap-3 sm:gap-4 relative">
          {STEPS.map((step) => {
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
                    'group w-full flex flex-col items-center gap-2.5 p-3 rounded-2xl text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]',
                    isClickable ? 'cursor-pointer' : 'cursor-default',
                    isCurrent && 'bg-[#FFF5F2] dark:bg-white/5 shadow-subtle'
                  )}
                >
                  {/* Step Badge */}
                  <div
                    className={cn(
                      'relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl text-xs font-semibold font-mono transition-all',
                      isCompleted
                        ? 'bg-[#2D5A43] text-white shadow-sage'
                        : isCurrent
                        ? 'bg-[#E85D42] text-white shadow-coral ring-4 ring-[#E85D42]/20'
                        : 'bg-[#F2EFE9] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 text-[#6E675F] dark:text-[#A69E94]'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>

                  {/* Step Label */}
                  <div className="flex flex-col">
                    <span
                      className={cn(
                        'text-xs font-bold transition-colors',
                        isCurrent
                          ? 'text-[#E85D42] dark:text-[#F87154]'
                          : isCompleted
                          ? 'text-[#1E1A14] dark:text-[#F4F0E8]'
                          : 'text-[#6E675F] dark:text-[#A69E94]'
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="text-[10px] text-[#6E675F] dark:text-[#A69E94] uppercase tracking-wider font-mono">
                      0{step.id} · {step.shortTitle}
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
