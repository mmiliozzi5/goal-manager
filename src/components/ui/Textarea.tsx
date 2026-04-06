'use client'

import { forwardRef, TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string | null
  maxLength?: number
  currentLength?: number
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, maxLength, currentLength, className = '', id, ...props }, ref) => {
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          maxLength={maxLength}
          className={[
            'w-full rounded-lg border px-3 py-2 text-sm transition-colors duration-150 resize-none',
            'bg-white text-gray-900 placeholder:text-gray-400',
            'dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            error
              ? 'border-red-400 focus:ring-red-400 dark:border-red-500'
              : 'border-gray-300 focus:ring-blue-500 dark:border-gray-600',
            className,
          ].join(' ')}
          {...props}
        />
        <div className="flex justify-between items-center">
          {error ? (
            <p className="text-xs text-red-500 dark:text-red-400">{error}</p>
          ) : (
            <span />
          )}
          {maxLength !== undefined && currentLength !== undefined && (
            <p className={`text-xs tabular-nums ${currentLength >= maxLength ? 'text-red-500' : 'text-gray-400 dark:text-gray-500'}`}>
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'
