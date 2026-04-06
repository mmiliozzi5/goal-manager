'use client'

import { Button } from './Button'

interface EmptyStateProps {
  variant: 'empty' | 'filtered'
  onCreateGoal: () => void
  onClearFilters?: () => void
}

export function EmptyState({ variant, onCreateGoal, onClearFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      {/* Icon */}
      <div className="mb-6 text-gray-300 dark:text-gray-600">
        {variant === 'empty' ? (
          <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 80 80" stroke="currentColor" strokeWidth={1}>
            <circle cx="40" cy="40" r="28" strokeDasharray="4 4" />
            <circle cx="40" cy="40" r="16" />
            <circle cx="40" cy="40" r="5" fill="currentColor" stroke="none" />
            <line x1="40" y1="12" x2="40" y2="7" strokeWidth={2} strokeLinecap="round" />
            <line x1="40" y1="68" x2="40" y2="73" strokeWidth={2} strokeLinecap="round" />
            <line x1="12" y1="40" x2="7" y2="40" strokeWidth={2} strokeLinecap="round" />
            <line x1="68" y1="40" x2="73" y2="40" strokeWidth={2} strokeLinecap="round" />
          </svg>
        ) : (
          <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 80 80" stroke="currentColor" strokeWidth={1}>
            <rect x="12" y="20" width="56" height="44" rx="6" />
            <line x1="22" y1="34" x2="58" y2="34" strokeWidth={1.5} strokeLinecap="round" />
            <line x1="22" y1="44" x2="48" y2="44" strokeWidth={1.5} strokeLinecap="round" />
            <line x1="22" y1="54" x2="38" y2="54" strokeWidth={1.5} strokeLinecap="round" />
            <circle cx="58" cy="54" r="10" className="fill-gray-200 dark:fill-gray-700" stroke="currentColor" />
            <line x1="54" y1="58" x2="62" y2="50" strokeWidth={1.5} strokeLinecap="round" />
            <line x1="54" y1="50" x2="62" y2="58" strokeWidth={1.5} strokeLinecap="round" />
          </svg>
        )}
      </div>

      {/* Copy */}
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
        {variant === 'empty' ? 'No goals yet' : 'No goals match this filter'}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-xs">
        {variant === 'empty'
          ? 'Start by adding your first goal and track your progress.'
          : 'Try adjusting your filter or create a new goal.'}
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={onCreateGoal} size="md">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Goal
        </Button>
        {variant === 'filtered' && onClearFilters && (
          <Button variant="secondary" size="md" onClick={onClearFilters}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  )
}
