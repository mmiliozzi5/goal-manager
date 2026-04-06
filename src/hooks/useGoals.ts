'use client'

import { useMemo, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { DEFAULT_FILTER, STORAGE_KEY } from '@/lib/constants'
import { applyFilters, computeAutoStatus, computeStats } from '@/lib/utils'
import type { FilterState, Goal, GoalFormData, GoalStatus } from '@/lib/types'
import { useLocalStorage } from './useLocalStorage'

export function useGoals() {
  const [goals, setGoals] = useLocalStorage<Goal[]>(STORAGE_KEY, [])
  const [filters, setFiltersState] = useState<FilterState>(DEFAULT_FILTER)

  const stats = useMemo(() => computeStats(goals), [goals])
  const filteredGoals = useMemo(() => applyFilters(goals, filters), [goals, filters])

  function createGoal(data: GoalFormData) {
    const now = new Date().toISOString()
    const newGoal: Goal = {
      id: uuidv4(),
      ...data,
      milestones: data.milestones ?? [],
      createdAt: now,
      updatedAt: now,
    }
    setGoals([newGoal, ...goals])
  }

  function updateGoal(id: string, data: Partial<GoalFormData>) {
    setGoals(
      goals.map((g) =>
        g.id === id
          ? { ...g, ...data, updatedAt: new Date().toISOString() }
          : g,
      ),
    )
  }

  function deleteGoal(id: string) {
    setGoals(goals.filter((g) => g.id !== id))
  }

  function updateStatus(id: string, status: GoalStatus) {
    setGoals(
      goals.map((g) =>
        g.id === id ? { ...g, status, updatedAt: new Date().toISOString() } : g,
      ),
    )
  }

  function toggleMilestone(goalId: string, milestoneId: string) {
    setGoals(
      goals.map((g) => {
        if (g.id !== goalId) return g
        const prevMilestones = g.milestones
        const newMilestones = prevMilestones.map((m) =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m,
        )
        const newStatus = computeAutoStatus(g.status, newMilestones, prevMilestones)
        return {
          ...g,
          milestones: newMilestones,
          status: newStatus,
          updatedAt: new Date().toISOString(),
        }
      }),
    )
  }

  function setFilters(partial: Partial<FilterState>) {
    setFiltersState((prev) => ({ ...prev, ...partial }))
  }

  function clearFilters() {
    setFiltersState(DEFAULT_FILTER)
  }

  return {
    goals,
    filteredGoals,
    filters,
    stats,
    createGoal,
    updateGoal,
    deleteGoal,
    updateStatus,
    toggleMilestone,
    setFilters,
    clearFilters,
  }
}
