'use client'

interface StatsCardProps {
  label: string
  value: number
  colorClass: string
  bgClass: string
  icon: React.ReactNode
}

export function StatsCard({ label, value, colorClass, bgClass, icon }: StatsCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 shadow-sm">
      <div className={`flex-shrink-0 rounded-xl p-2 ${bgClass}`}>
        <div className={`w-5 h-5 ${colorClass}`}>{icon}</div>
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-none">{value}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{label}</p>
      </div>
    </div>
  )
}
