import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import type { TodoFilters, Priority } from '../types'
import { PRIORITY_CONFIG } from '../types'

interface Props {
  filters: TodoFilters
  categories: string[]
  totalCount: number
  onUpdate: (patch: Partial<TodoFilters>) => void
  onReset: () => void
  onBulkDeleteCompleted: () => void
  completedCount: number
}

const SORT_OPTIONS = [
  { value: 'created_at', label: 'Date Created' },
  { value: 'updated_at', label: 'Date Updated' },
  { value: 'title', label: 'Title' },
  { value: 'priority', label: 'Priority' },
  { value: 'due_date', label: 'Due Date' },
]

export function FilterBar({ filters, categories, totalCount, onUpdate, onReset, onBulkDeleteCompleted, completedCount }: Props) {
  const hasActiveFilters =
    filters.search || filters.completed !== null || filters.priority || filters.category

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-4 mb-4 space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search todos…"
          value={filters.search}
          onChange={e => onUpdate({ search: e.target.value })}
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-800 dark:text-gray-200 placeholder-gray-400"
        />
        {filters.search && (
          <button
            onClick={() => onUpdate({ search: '' })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap gap-2 items-center">
        {/* Status filter */}
        <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden text-xs font-medium">
          {[
            { value: null, label: 'All' },
            { value: false, label: 'Active' },
            { value: true, label: 'Done' },
          ].map(opt => (
            <button
              key={String(opt.value)}
              onClick={() => onUpdate({ completed: opt.value as boolean | null })}
              className={`px-3 py-1.5 transition-colors ${
                filters.completed === opt.value
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Priority filter */}
        <select
          value={filters.priority ?? ''}
          onChange={e => onUpdate({ priority: (e.target.value as Priority) || null })}
          className="text-xs px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Priorities</option>
          {(Object.keys(PRIORITY_CONFIG) as Priority[]).map(p => (
            <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
          ))}
        </select>

        {/* Category filter */}
        {categories.length > 0 && (
          <select
            value={filters.category ?? ''}
            onChange={e => onUpdate({ category: e.target.value || null })}
            className="text-xs px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        )}

        {/* Sort */}
        <div className="flex items-center gap-1 ml-auto">
          <SlidersHorizontal size={14} className="text-gray-400" />
          <select
            value={filters.sort_by}
            onChange={e => onUpdate({ sort_by: e.target.value as TodoFilters['sort_by'] })}
            className="text-xs px-2 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <button
            onClick={() => onUpdate({ sort_order: filters.sort_order === 'asc' ? 'desc' : 'asc' })}
            title={filters.sort_order === 'asc' ? 'Ascending' : 'Descending'}
            className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-500 hover:text-indigo-600 hover:border-indigo-300 transition-colors"
          >
            <ArrowUpDown size={14} className={filters.sort_order === 'asc' ? 'rotate-180' : ''} />
          </button>
        </div>
      </div>

      {/* Active filter chips + bulk actions */}
      {(hasActiveFilters || completedCount > 0) && (
        <div className="flex items-center justify-between pt-1 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span>{totalCount} result{totalCount !== 1 ? 's' : ''}</span>
            {hasActiveFilters && (
              <button
                onClick={onReset}
                className="flex items-center gap-1 text-indigo-500 hover:text-indigo-700 font-medium"
              >
                <X size={12} /> Clear filters
              </button>
            )}
          </div>
          {completedCount > 0 && (
            <button
              onClick={onBulkDeleteCompleted}
              className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              Clear {completedCount} completed
            </button>
          )}
        </div>
      )}
    </div>
  )
}
