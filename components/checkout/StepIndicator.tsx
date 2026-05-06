'use client'

import { Check } from 'lucide-react'

interface StepIndicatorProps {
  currentStep: number
  steps: string[]
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((label, i) => {
        const step = i + 1
        const completed = step < currentStep
        const active = step === currentStep

        return (
          <div key={label} className="flex items-center">
            {/* Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  completed
                    ? 'bg-encanto-green text-white'
                    : active
                    ? 'bg-encanto-gold text-white ring-4 ring-encanto-gold/20'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {completed ? <Check className="w-4 h-4" /> : step}
              </div>
              <span
                className={`text-[10px] mt-1 font-medium whitespace-nowrap ${
                  active ? 'text-encanto-gold' : completed ? 'text-encanto-green' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
            </div>

            {/* Connector */}
            {i < steps.length - 1 && (
              <div
                className={`h-0.5 w-12 sm:w-20 mx-1 mt-[-10px] transition-all ${
                  completed ? 'bg-encanto-green' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
