'use client'

import { FILTER_OPTIONS } from '@/lib/constants'
import type { FilterState, GoalStatus } from '@/lib/types'

interface FilterBarProps {
  filters: FilterState
  onFilterChange: (status: GoalStatus | 'all') => void
  counts: Record<string, number>
}

export function FilterBar({ filters, onFilterChange, counts }: FilterBarProps) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {FILTER_OPTIONS.map((opt) => {
        const active = filters.status === opt.value
        const count = opt.value === 'all'
          ? Object.values(counts).reduce((a, b) => a + b, 0)
          : (counts[opt.value] ?? 0)

        return (
          <button
            key={opt.value}
            onClick={() => onFilterChange(opt.value as GoalStatus | 'all')}
            className={[
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150',
              active
                ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700',
            ].join(' ')}
          >
            {opt.label}
            <span
              className={[
                'rounded-full px-1.5 py-0.5 text-xs tabular-nums leading-none',
                active
                  ? 'bg-white/20 dark:bg-black/20'
                  : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
              ].join(' ')}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
