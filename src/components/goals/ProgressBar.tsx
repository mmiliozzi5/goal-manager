'use client'

import { getProgress } from '@/lib/utils'
import type { Milestone } from '@/lib/types'

interface ProgressBarProps {
  milestones: Milestone[]
}

export function ProgressBar({ milestones }: ProgressBarProps) {
  if (milestones.length === 0) return null

  const completed = milestones.filter((m) => m.completed).length
  const total = milestones.length
  const pct = getProgress(milestones)
  const isComplete = pct === 100

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>{completed}/{total} milestones</span>
        <span className={isComplete ? 'text-green-600 dark:text-green-400 font-medium' : ''}>
          {pct}%
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <div
          className={[
            'h-full rounded-full transition-[width] duration-500 ease-out',
            isComplete
              ? 'bg-green-500 dark:bg-green-400'
              : 'bg-blue-500 dark:bg-blue-400',
          ].join(' ')}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
