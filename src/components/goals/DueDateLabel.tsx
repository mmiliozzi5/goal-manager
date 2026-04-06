'use client'

import { formatDueDate } from '@/lib/utils'

interface DueDateLabelProps {
  dueDate: string
}

const variantClasses = {
  ok: 'text-gray-500 dark:text-gray-400',
  soon: 'text-amber-600 dark:text-amber-400',
  today: 'text-amber-600 dark:text-amber-400 font-medium',
  overdue: 'text-red-600 dark:text-red-400 font-medium',
}

export function DueDateLabel({ dueDate }: DueDateLabelProps) {
  const { label, variant } = formatDueDate(dueDate)

  return (
    <span className={`inline-flex items-center gap-1 text-xs ${variantClasses[variant]}`}>
      <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      {label}
    </span>
  )
}
