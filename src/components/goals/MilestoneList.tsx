'use client'

import type { Milestone } from '@/lib/types'

interface MilestoneListProps {
  milestones: Milestone[]
  goalId: string
  onToggle: (goalId: string, milestoneId: string) => void
}

export function MilestoneList({ milestones, goalId, onToggle }: MilestoneListProps) {
  if (milestones.length === 0) {
    return (
      <p className="text-xs text-gray-400 dark:text-gray-500 italic py-1">
        No milestones added yet.
      </p>
    )
  }

  return (
    <ul className="space-y-1.5">
      {milestones.map((milestone) => (
        <li key={milestone.id}>
          <label className="flex items-start gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={milestone.completed}
              onChange={() => onToggle(goalId, milestone.id)}
              className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-gray-300 text-blue-600 transition-all cursor-pointer dark:border-gray-600 dark:bg-gray-700 focus:ring-blue-500 focus:ring-offset-0"
            />
            <span
              className={[
                'text-sm transition-all duration-200 leading-snug',
                milestone.completed
                  ? 'line-through text-gray-400 dark:text-gray-500 opacity-70'
                  : 'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100',
              ].join(' ')}
            >
              {milestone.title}
            </span>
          </label>
        </li>
      ))}
    </ul>
  )
}
