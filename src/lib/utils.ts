import type { DashboardStats, Goal, GoalStatus, Milestone } from './types'
import type { FilterState } from './types'

export function getProgress(milestones: Milestone[]): number {
  if (milestones.length === 0) return 0
  const done = milestones.filter((m) => m.completed).length
  return Math.round((done / milestones.length) * 100)
}

export type DueDateVariant = 'ok' | 'soon' | 'today' | 'overdue'

export interface DueDateInfo {
  label: string
  variant: DueDateVariant
}

export function formatDueDate(dueDate: string): DueDateInfo {
  const due = new Date(dueDate)
  const today = new Date()

  // Normalize both to midnight
  due.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)

  const diffMs = due.getTime() - today.getTime()
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return { label: 'Due today', variant: 'today' }
  if (diffDays === 1) return { label: '1 day left', variant: 'soon' }
  if (diffDays > 1 && diffDays <= 3) return { label: `${diffDays} days left`, variant: 'soon' }
  if (diffDays > 3) return { label: `${diffDays} days left`, variant: 'ok' }
  if (diffDays === -1) return { label: 'Overdue by 1 day', variant: 'overdue' }
  return { label: `Overdue by ${Math.abs(diffDays)} days`, variant: 'overdue' }
}

export function isOverdue(goal: Goal): boolean {
  if (!goal.dueDate) return false
  if (goal.status === 'completed') return false
  const { variant } = formatDueDate(goal.dueDate)
  return variant === 'overdue'
}

export function computeAutoStatus(
  current: GoalStatus,
  milestones: Milestone[],
  prevMilestones: Milestone[],
): GoalStatus {
  if (milestones.length === 0) return current

  const completedCount = milestones.filter((m) => m.completed).length
  const prevCompletedCount = prevMilestones.filter((m) => m.completed).length
  const allDone = completedCount === milestones.length

  // All milestones checked → completed
  if (allDone) return 'completed'

  // Was completed, now unchecked → revert to in-progress
  if (current === 'completed' && !allDone) return 'in-progress'

  // First milestone checked → move from not-started to in-progress
  if (current === 'not-started' && completedCount > 0 && prevCompletedCount === 0) {
    return 'in-progress'
  }

  return current
}

export function computeStats(goals: Goal[]): DashboardStats {
  const overdue = goals.filter(isOverdue).length
  return {
    total: goals.length,
    completed: goals.filter((g) => g.status === 'completed').length,
    inProgress: goals.filter((g) => g.status === 'in-progress').length,
    onHold: goals.filter((g) => g.status === 'on-hold').length,
    notStarted: goals.filter((g) => g.status === 'not-started').length,
    overdue,
  }
}

export function applyFilters(goals: Goal[], filters: FilterState): Goal[] {
  let result = goals
  if (filters.status !== 'all') {
    result = result.filter((g) => g.status === filters.status)
  }
  return result
}

export function validateGoalName(name: string): string | null {
  const trimmed = name.trim()
  if (!trimmed) return 'Name is required'
  if (trimmed.length > 100) return 'Name must be 100 characters or fewer'
  return null
}

export function validateDueDate(dueDate: string): string | null {
  if (!dueDate) return null
  const due = new Date(dueDate)
  due.setHours(0, 0, 0, 0)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (due < today) return 'This date is in the past'
  return null
}
