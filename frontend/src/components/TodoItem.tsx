import { useState } from 'react'
import { Check, Pencil, Trash2, Calendar, Tag, ChevronDown, ChevronUp } from 'lucide-react'
import { format, isPast, isToday, parseISO } from 'date-fns'
import type { Todo, TodoUpdate } from '../types'
import { PRIORITY_CONFIG } from '../types'
import { TodoForm } from './TodoForm'

interface Props {
  todo: Todo
  onToggle: (id: number) => void
  onUpdate: (id: number, data: TodoUpdate) => Promise<unknown>
  onDelete: (id: number) => void
}

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [confirming, setConfirming] = useState(false)

  const pCfg = PRIORITY_CONFIG[todo.priority]

  const dueDateInfo = todo.due_date
    ? (() => {
        const d = parseISO(todo.due_date)
        const overdue = !todo.completed && isPast(d) && !isToday(d)
        const dueToday = isToday(d)
        return {
          label: isToday(d) ? 'Today' : format(d, 'MMM d, yyyy'),
          overdue,
          dueToday,
        }
      })()
    : null

  const handleDelete = () => {
    if (confirming) { onDelete(todo.id); setConfirming(false) }
    else { setConfirming(true); setTimeout(() => setConfirming(false), 3000) }
  }

  return (
    <>
      <div
        className={`group bg-white dark:bg-gray-800 rounded-2xl border transition-all duration-200 hover:shadow-md ${
          todo.completed ? 'opacity-60' : ''
        }`}
        style={{ borderColor: `${todo.color}44`, borderLeftColor: todo.color, borderLeftWidth: 4 }}
      >
        <div className="flex items-start gap-3 p-4">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(todo.id)}
            className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110 active:animate-check-bounce focus:outline-none focus:ring-2 focus:ring-offset-1"
            style={{
              borderColor: todo.completed ? todo.color : '#d1d5db',
              backgroundColor: todo.completed ? todo.color : 'transparent',
              '--tw-ring-color': todo.color,
            } as React.CSSProperties}
          >
            {todo.completed && <Check size={13} className="text-white" strokeWidth={3} />}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap">
              <span
                className={`flex-1 text-sm font-semibold leading-snug ${
                  todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-100'
                }`}
              >
                {todo.title}
              </span>

              {/* Priority badge */}
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${pCfg.bg} ${pCfg.color} ${pCfg.border} border flex-shrink-0`}>
                <span className={`w-1.5 h-1.5 rounded-full ${pCfg.dot}`} />
                {pCfg.label}
              </span>
            </div>

            {/* Meta row */}
            <div className="flex items-center flex-wrap gap-2 mt-1.5">
              {todo.category && (
                <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                  <Tag size={11} />
                  {todo.category}
                </span>
              )}
              {dueDateInfo && (
                <span
                  className={`flex items-center gap-1 text-xs font-medium ${
                    dueDateInfo.overdue
                      ? 'text-red-500'
                      : dueDateInfo.dueToday
                      ? 'text-orange-500'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  <Calendar size={11} />
                  {dueDateInfo.overdue ? 'Overdue · ' : dueDateInfo.dueToday ? 'Due today · ' : ''}
                  {dueDateInfo.label}
                </span>
              )}
              {todo.description && (
                <button
                  onClick={() => setExpanded(v => !v)}
                  className="text-xs text-indigo-400 hover:text-indigo-600 flex items-center gap-0.5 transition-colors"
                >
                  {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  {expanded ? 'less' : 'more'}
                </button>
              )}
            </div>

            {/* Expanded description */}
            {expanded && todo.description && (
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2 leading-relaxed animate-slide-in">
                {todo.description}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
              title="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={handleDelete}
              className={`p-1.5 rounded-lg transition-colors ${
                confirming
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-600'
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30'
              }`}
              title={confirming ? 'Click again to confirm' : 'Delete'}
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>

      {editing && (
        <TodoForm
          mode="edit"
          todo={todo}
          onSubmit={(data) => onUpdate(todo.id, data)}
          onClose={() => setEditing(false)}
        />
      )}
    </>
  )
}
