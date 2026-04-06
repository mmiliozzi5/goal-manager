'use client'

import { FormEvent, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { STATUS_OPTIONS } from '@/lib/constants'
import type { Goal, GoalFormData, GoalStatus, Milestone } from '@/lib/types'
import { validateDueDate, validateGoalName } from '@/lib/utils'

interface GoalFormProps {
  initialValues?: Goal
  onSubmit: (data: GoalFormData) => void
  onCancel: () => void
}

interface FormErrors {
  name?: string | null
  dueDate?: string | null
}

export function GoalForm({ initialValues, onSubmit, onCancel }: GoalFormProps) {
  const isEdit = !!initialValues

  const [name, setName] = useState(initialValues?.name ?? '')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  const [status, setStatus] = useState<GoalStatus>(initialValues?.status ?? 'not-started')
  const [dueDate, setDueDate] = useState(initialValues?.dueDate ?? '')
  const [milestones, setMilestones] = useState<Milestone[]>(initialValues?.milestones ?? [])
  const [newMilestone, setNewMilestone] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  // Sync if initialValues changes (e.g. opening edit modal with different goal)
  useEffect(() => {
    if (initialValues) {
      setName(initialValues.name)
      setDescription(initialValues.description ?? '')
      setStatus(initialValues.status)
      setDueDate(initialValues.dueDate ?? '')
      setMilestones(initialValues.milestones)
    }
  }, [initialValues?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  function validate(): FormErrors {
    return {
      name: validateGoalName(name),
      dueDate: dueDate ? validateDueDate(dueDate) : null,
    }
  }

  function handleBlurName() {
    if (submitted) setErrors((e) => ({ ...e, name: validateGoalName(name) }))
  }

  function handleBlurDueDate() {
    if (submitted) setErrors((e) => ({ ...e, dueDate: dueDate ? validateDueDate(dueDate) : null }))
  }

  function addMilestone() {
    const trimmed = newMilestone.trim()
    if (!trimmed) return
    setMilestones((prev) => [...prev, { id: uuidv4(), title: trimmed, completed: false }])
    setNewMilestone('')
  }

  function removeMilestone(id: string) {
    setMilestones((prev) => prev.filter((m) => m.id !== id))
  }

  function handleMilestoneKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      addMilestone()
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate()
    setErrors(errs)
    if (errs.name) return

    // Strip empty milestones
    const cleanMilestones = milestones.filter((m) => m.title.trim())

    onSubmit({
      name: name.trim(),
      description: description.trim() || undefined,
      status,
      dueDate: dueDate || undefined,
      milestones: cleanMilestones,
    })
  }

  const statusSelectOptions = STATUS_OPTIONS.map((o) => ({ value: o.value, label: o.label }))

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Name */}
      <Input
        label="Goal name *"
        placeholder="e.g. Learn Spanish to B2 level"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={handleBlurName}
        error={errors.name}
        maxLength={100}
        autoFocus
      />

      {/* Description */}
      <Textarea
        label="Description"
        placeholder="What does success look like?"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
        maxLength={500}
        currentLength={description.length}
      />

      {/* Status + Due date row */}
      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as GoalStatus)}
          options={statusSelectOptions}
        />
        <Input
          label="Due date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          onBlur={handleBlurDueDate}
          error={errors.dueDate}
          hint={undefined}
        />
      </div>
      {/* Past date warning (non-blocking) */}
      {dueDate && validateDueDate(dueDate) && !errors.dueDate && (
        <p className="text-xs text-amber-500 dark:text-amber-400">This date is in the past</p>
      )}

      {/* Milestones */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Milestones
        </label>

        {milestones.length > 0 && (
          <ul className="space-y-1.5 mb-2">
            {milestones.map((m, i) => (
              <li key={m.id} className="flex items-center gap-2 text-sm">
                <span className="text-gray-400 dark:text-gray-500 text-xs w-4 flex-shrink-0 text-right">{i + 1}.</span>
                <span className={[
                  'flex-1 text-gray-700 dark:text-gray-300',
                  m.completed ? 'line-through opacity-60' : '',
                ].join(' ')}>
                  {m.title}
                </span>
                <button
                  type="button"
                  onClick={() => removeMilestone(m.id)}
                  className="text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400 transition-colors p-0.5"
                  aria-label="Remove milestone"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add a milestone and press Enter"
            value={newMilestone}
            onChange={(e) => setNewMilestone(e.target.value)}
            onKeyDown={handleMilestoneKeyDown}
            maxLength={200}
            className={[
              'flex-1 rounded-lg border px-3 py-2 text-sm transition-colors duration-150',
              'bg-white text-gray-900 placeholder:text-gray-400',
              'dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500',
              'border-gray-300 dark:border-gray-600',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            ].join(' ')}
          />
          <Button type="button" variant="secondary" size="sm" onClick={addMilestone}>
            Add
          </Button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" size="md" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="md">
          {isEdit ? 'Save changes' : 'Create goal'}
        </Button>
      </div>
    </form>
  )
}
