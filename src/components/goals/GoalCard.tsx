'use client'

import { KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { isOverdue } from '@/lib/utils'
import type { Goal, GoalStatus } from '@/lib/types'
import { DueDateLabel } from './DueDateLabel'
import { GoalStatusBadge } from './GoalStatusBadge'
import { MilestoneList } from './MilestoneList'
import { ProgressBar } from './ProgressBar'

interface GoalCardProps {
  goal: Goal
  index: number
  onUpdate: (id: string, data: Partial<{ name: string; description: string }>) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: GoalStatus) => void
  onToggleMilestone: (goalId: string, milestoneId: string) => void
  onEdit: (goal: Goal) => void
}

export function GoalCard({
  goal,
  index,
  onUpdate,
  onDelete,
  onStatusChange,
  onToggleMilestone,
  onEdit,
}: GoalCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [isEditingName, setIsEditingName] = useState(false)
  const [editName, setEditName] = useState(goal.name)
  const [shaking, setShaking] = useState(false)
  const [pulsing, setPulsing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const overdue = isOverdue(goal)

  // Track when all milestones become complete to trigger pulse
  const prevAllDone = useRef(
    goal.milestones.length > 0 && goal.milestones.every((m) => m.completed),
  )
  useEffect(() => {
    const allDone = goal.milestones.length > 0 && goal.milestones.every((m) => m.completed)
    if (allDone && !prevAllDone.current) {
      setPulsing(true)
      const t = setTimeout(() => setPulsing(false), 700)
      return () => clearTimeout(t)
    }
    prevAllDone.current = allDone
  }, [goal.milestones])

  // Stagger class (cap at 6)
  const staggerClass = `stagger-${Math.min(index + 1, 6)}`

  function startEditName() {
    setEditName(goal.name)
    setIsEditingName(true)
    setTimeout(() => inputRef.current?.focus(), 0)
  }

  const commitName = useCallback(() => {
    const trimmed = editName.trim()
    if (!trimmed) {
      setShaking(true)
      setTimeout(() => {
        setShaking(false)
        setEditName(goal.name)
        setIsEditingName(false)
      }, 400)
      return
    }
    if (trimmed !== goal.name) {
      onUpdate(goal.id, { name: trimmed })
    }
    setIsEditingName(false)
  }, [editName, goal.id, goal.name, onUpdate])

  function handleNameKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commitName()
    if (e.key === 'Escape') {
      setEditName(goal.name)
      setIsEditingName(false)
    }
  }

  return (
    <>
      <div
        className={[
          'group relative rounded-2xl border bg-white dark:bg-gray-900 shadow-sm',
          'transition-shadow duration-200 hover:shadow-md',
          'animate-card-enter',
          staggerClass,
          overdue
            ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/20 border-l-4 border-l-red-500'
            : 'border-gray-200 dark:border-gray-700',
          pulsing ? 'animate-complete-pulse' : '',
        ].join(' ')}
      >
        {/* Card body */}
        <div className="p-4 space-y-3">
          {/* Top row: status + actions */}
          <div className="flex items-center justify-between gap-2">
            <GoalStatusBadge
              status={goal.status}
              onChange={(s) => onStatusChange(goal.id, s)}
            />
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <button
                onClick={() => onEdit(goal)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
                aria-label="Edit goal"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => setConfirmDelete(true)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                aria-label="Delete goal"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Name — inline editable */}
          {isEditingName ? (
            <input
              ref={inputRef}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={commitName}
              onKeyDown={handleNameKey}
              maxLength={100}
              className={[
                'w-full text-sm font-semibold bg-transparent border-b-2 border-blue-400',
                'text-gray-900 dark:text-gray-100 focus:outline-none pb-0.5',
                shaking ? 'animate-shake' : '',
              ].join(' ')}
            />
          ) : (
            <h3
              role="button"
              tabIndex={0}
              onClick={startEditName}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') startEditName() }}
              title="Click to edit"
              className="text-sm font-semibold text-gray-900 dark:text-gray-100 cursor-text hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2 leading-snug"
            >
              {goal.name}
            </h3>
          )}

          {/* Description */}
          {goal.description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
              {goal.description}
            </p>
          )}

          {/* Progress bar */}
          {goal.milestones.length > 0 && <ProgressBar milestones={goal.milestones} />}

          {/* Footer: due date + expand */}
          <div className="flex items-center justify-between pt-1">
            {goal.dueDate ? (
              <DueDateLabel dueDate={goal.dueDate} />
            ) : (
              <span />
            )}

            {goal.milestones.length > 0 && (
              <button
                onClick={() => setExpanded((v) => !v)}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                aria-label={expanded ? 'Collapse milestones' : 'Expand milestones'}
              >
                {expanded ? 'Hide' : `${goal.milestones.length} milestone${goal.milestones.length !== 1 ? 's' : ''}`}
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            )}
          </div>

          {/* Expandable milestones */}
          {expanded && goal.milestones.length > 0 && (
            <div className="border-t border-gray-100 dark:border-gray-800 pt-3 mt-1">
              <MilestoneList
                milestones={goal.milestones}
                goalId={goal.id}
                onToggle={onToggleMilestone}
              />
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => onDelete(goal.id)}
        title="Delete goal"
        message={`Are you sure you want to delete "${goal.name}"? This cannot be undone.`}
      />
    </>
  )
}
