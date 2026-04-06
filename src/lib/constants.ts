import type { FilterState, GoalStatus } from './types'

export interface StatusOption {
  value: GoalStatus | 'all'
  label: string
  badgeBg: string
  badgeText: string
  ringColor: string
}

export const STATUS_OPTIONS: StatusOption[] = [
  {
    value: 'not-started',
    label: 'Not Started',
    badgeBg: 'bg-gray-100 dark:bg-gray-700',
    badgeText: 'text-gray-600 dark:text-gray-300',
    ringColor: 'ring-gray-300 dark:ring-gray-600',
  },
  {
    value: 'in-progress',
    label: 'In Progress',
    badgeBg: 'bg-blue-100 dark:bg-blue-900/40',
    badgeText: 'text-blue-700 dark:text-blue-300',
    ringColor: 'ring-blue-400 dark:ring-blue-500',
  },
  {
    value: 'on-hold',
    label: 'On Hold',
    badgeBg: 'bg-orange-100 dark:bg-orange-900/40',
    badgeText: 'text-orange-700 dark:text-orange-300',
    ringColor: 'ring-orange-400 dark:ring-orange-500',
  },
  {
    value: 'completed',
    label: 'Completed',
    badgeBg: 'bg-green-100 dark:bg-green-900/40',
    badgeText: 'text-green-700 dark:text-green-300',
    ringColor: 'ring-green-400 dark:ring-green-500',
  },
]

export const FILTER_OPTIONS: StatusOption[] = [
  {
    value: 'all',
    label: 'All',
    badgeBg: '',
    badgeText: '',
    ringColor: '',
  },
  ...STATUS_OPTIONS,
]

export const STORAGE_KEY = 'goal-manager-goals'

export const DEFAULT_FILTER: FilterState = { status: 'all' }
