'use client'

import { STATUS_OPTIONS } from '@/lib/constants'
import type { GoalStatus } from '@/lib/types'

interface GoalStatusBadgeProps {
  status: GoalStatus
  onChange?: (status: GoalStatus) => void
  readonly?: boolean
}

export function GoalStatusBadge({ status, onChange, readonly = false }: GoalStatusBadgeProps) {
  const option = STATUS_OPTIONS.find((o) => o.value === status)
  if (!option) return null

  if (readonly || !onChange) {
    return (
      <span
        className={[
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors duration-300',
          option.badgeBg,
          option.badgeText,
        ].join(' ')}
      >
        {option.label}
      </span>
    )
  }

  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as GoalStatus)}
      onClick={(e) => e.stopPropagation()}
      aria-label="Change status"
      className={[
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium cursor-pointer',
        'transition-colors duration-300 border-0 focus:outline-none focus:ring-2 focus:ring-offset-1',
        'appearance-none',
        option.badgeBg,
        option.badgeText,
        option.ringColor,
      ].join(' ')}
    >
      {STATUS_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}
