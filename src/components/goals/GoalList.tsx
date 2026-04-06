'use client'

import { EmptyState } from '@/components/ui/EmptyState'
import type { FilterState, Goal, GoalStatus } from '@/lib/types'
import { GoalCard } from './GoalCard'

interface GoalListProps {
  goals: Goal[]
  allGoalsCount: number
  filters: FilterState
  onUpdate: (id: string, data: Partial<{ name: string; description: string }>) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: GoalStatus) => void
  onToggleMilestone: (goalId: string, milestoneId: string) => void
  onEdit: (goal: Goal) => void
  onCreateGoal: () => void
  onClearFilters: () => void
}

export function GoalList({
  goals,
  allGoalsCount,
  filters,
  onUpdate,
  onDelete,
  onStatusChange,
  onToggleMilestone,
  onEdit,
  onCreateGoal,
  onClearFilters,
}: GoalListProps) {
  if (goals.length === 0) {
    const variant = allGoalsCount === 0 ? 'empty' : 'filtered'
    return (
      <EmptyState
        variant={variant}
        onCreateGoal={onCreateGoal}
        onClearFilters={filters.status !== 'all' ? onClearFilters : undefined}
      />
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {goals.map((goal, index) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          index={index}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onToggleMilestone={onToggleMilestone}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}
