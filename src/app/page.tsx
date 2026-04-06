'use client'

import { useState } from 'react'
import { StatsGrid } from '@/components/dashboard/StatsGrid'
import { FilterBar } from '@/components/goals/FilterBar'
import { GoalList } from '@/components/goals/GoalList'
import { GoalModal } from '@/components/goals/GoalModal'
import { Header } from '@/components/layout/Header'
import { useGoals } from '@/hooks/useGoals'
import type { Goal, GoalFormData, GoalStatus } from '@/lib/types'

export default function HomePage() {
  const {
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
  } = useGoals()

  const [modalOpen, setModalOpen] = useState(false)
  const [editGoal, setEditGoal] = useState<Goal | null>(null)

  function openCreate() {
    setEditGoal(null)
    setModalOpen(true)
  }

  function openEdit(goal: Goal) {
    setEditGoal(goal)
    setModalOpen(true)
  }

  function handleModalSubmit(data: GoalFormData) {
    if (editGoal) {
      updateGoal(editGoal.id, data)
    } else {
      createGoal(data)
    }
  }

  // Count per status for FilterBar badges
  const counts: Record<string, number> = {
    'not-started': stats.notStarted,
    'in-progress': stats.inProgress,
    'on-hold': stats.onHold,
    completed: stats.completed,
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header onNewGoal={openCreate} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats */}
        {goals.length > 0 && <StatsGrid stats={stats} />}

        {/* Filter bar */}
        {goals.length > 0 && (
          <FilterBar
            filters={filters}
            onFilterChange={(status: GoalStatus | 'all') => setFilters({ status })}
            counts={counts}
          />
        )}

        {/* Goal grid */}
        <GoalList
          goals={filteredGoals}
          allGoalsCount={goals.length}
          filters={filters}
          onUpdate={updateGoal}
          onDelete={deleteGoal}
          onStatusChange={updateStatus}
          onToggleMilestone={toggleMilestone}
          onEdit={openEdit}
          onCreateGoal={openCreate}
          onClearFilters={clearFilters}
        />
      </main>

      <GoalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        editGoal={editGoal}
      />
    </div>
  )
}
