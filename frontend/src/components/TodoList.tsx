import { ClipboardList } from 'lucide-react'
import { TodoItem } from './TodoItem'
import type { Todo, TodoUpdate } from '../types'

interface Props {
  todos: Todo[]
  loading: boolean
  onToggle: (id: number) => void
  onUpdate: (id: number, data: TodoUpdate) => Promise<unknown>
  onDelete: (id: number) => void
}

function SkeletonItem() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 animate-pulse">
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 mt-0.5" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
          <div className="h-3 bg-gray-100 dark:bg-gray-700/50 rounded w-1/3" />
        </div>
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded-full w-16" />
      </div>
    </div>
  )
}

export function TodoList({ todos, loading, onToggle, onUpdate, onDelete }: Props) {
  if (loading) {
    return (
      <div className="space-y-2.5">
        {[...Array(5)].map((_, i) => <SkeletonItem key={i} />)}
      </div>
    )
  }

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-3xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-4">
          <ClipboardList size={36} className="text-indigo-300 dark:text-indigo-600" />
        </div>
        <h3 className="text-base font-semibold text-gray-500 dark:text-gray-400">No todos found</h3>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Add a new todo or adjust your filters
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2.5">
      {todos.map(todo => (
        <div key={todo.id} className="animate-slide-in">
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  )
}
