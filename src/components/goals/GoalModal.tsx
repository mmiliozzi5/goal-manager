'use client'

import { Modal } from '@/components/ui/Modal'
import type { Goal, GoalFormData } from '@/lib/types'
import { GoalForm } from './GoalForm'

interface GoalModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: GoalFormData) => void
  editGoal?: Goal | null
}

export function GoalModal({ open, onClose, onSubmit, editGoal }: GoalModalProps) {
  function handleSubmit(data: GoalFormData) {
    onSubmit(data)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editGoal ? 'Edit goal' : 'New goal'}
      maxWidth="max-w-lg"
    >
      <GoalForm
        key={editGoal?.id ?? 'new'}
        initialValues={editGoal ?? undefined}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}
