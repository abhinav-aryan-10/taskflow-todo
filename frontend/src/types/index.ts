export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export interface Todo {
  id: number
  title: string
  description: string | null
  completed: boolean
  priority: Priority
  category: string | null
  color: string
  due_date: string | null
  created_at: string | null
  updated_at: string | null
}

export interface TodoCreate {
  title: string
  description?: string
  priority?: Priority
  category?: string
  color?: string
  due_date?: string
}

export interface TodoUpdate {
  title?: string
  description?: string
  completed?: boolean
  priority?: Priority
  category?: string
  color?: string
  due_date?: string
}

export interface TodoStats {
  total: number
  completed: number
  pending: number
  urgent: number
  high: number
  medium: number
  low: number
  categories: Record<string, number>
}

export interface TodoFilters {
  search: string
  completed: boolean | null
  priority: Priority | null
  category: string | null
  sort_by: 'created_at' | 'updated_at' | 'title' | 'priority' | 'due_date'
  sort_order: 'asc' | 'desc'
}

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string; border: string; dot: string }> = {
  urgent: { label: 'Urgent', color: 'text-red-700 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800', dot: 'bg-red-500' },
  high:   { label: 'High',   color: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-800', dot: 'bg-orange-500' },
  medium: { label: 'Medium', color: 'text-yellow-700 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-200 dark:border-yellow-800', dot: 'bg-yellow-500' },
  low:    { label: 'Low',    color: 'text-green-700 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800', dot: 'bg-green-500' },
}

export const COLOR_PRESETS = [
  '#6366f1', // indigo
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#ef4444', // red
  '#f97316', // orange
  '#eab308', // yellow
  '#22c55e', // green
  '#14b8a6', // teal
  '#3b82f6', // blue
  '#06b6d4', // cyan
  '#64748b', // slate
  '#a855f7', // purple
]
