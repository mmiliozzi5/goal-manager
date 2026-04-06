export type GoalStatus = 'not-started' | 'in-progress' | 'on-hold' | 'completed'

export interface Milestone {
  id: string
  title: string
  completed: boolean
}

export interface Goal {
  id: string
  name: string
  description?: string
  status: GoalStatus
  dueDate?: string
  milestones: Milestone[]
  createdAt: string
  updatedAt: string
}

export type GoalFormData = Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>

export interface FilterState {
  status: GoalStatus | 'all'
}

export interface DashboardStats {
  total: number
  completed: number
  inProgress: number
  onHold: number
  notStarted: number
  overdue: number
}
