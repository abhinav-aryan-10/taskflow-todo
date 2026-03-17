import { useState, useRef, useEffect } from 'react'
import { X, Plus, Calendar, Tag, Palette } from 'lucide-react'
import { ColorPicker } from './ColorPicker'
import type { TodoCreate, TodoUpdate, Todo, Priority } from '../types'
import { PRIORITY_CONFIG, COLOR_PRESETS } from '../types'

interface CreateProps {
  mode: 'create'
  onSubmit: (data: TodoCreate) => Promise<unknown>
  onClose: () => void
}

interface EditProps {
  mode: 'edit'
  todo: Todo
  onSubmit: (data: TodoUpdate) => Promise<unknown>
  onClose: () => void
}

type Props = CreateProps | EditProps

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: 'medium' as Priority,
  category: 'General',
  color: COLOR_PRESETS[0],
  due_date: '',
}

export function TodoForm(props: Props) {
  const isEdit = props.mode === 'edit'
  const existing = isEdit ? props.todo : null

  const [form, setForm] = useState({
    title: existing?.title ?? EMPTY_FORM.title,
    description: existing?.description ?? EMPTY_FORM.description,
    priority: existing?.priority ?? EMPTY_FORM.priority,
    category: existing?.category ?? EMPTY_FORM.category,
    color: existing?.color ?? EMPTY_FORM.color,
    due_date: existing?.due_date ?? EMPTY_FORM.due_date,
  })
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => { titleRef.current?.focus() }, [])

  const set = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) { setError('Title is required'); return }
    setSubmitting(true)
    setError('')
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        priority: form.priority,
        category: form.category.trim() || 'General',
        color: form.color,
        due_date: form.due_date || undefined,
      }
      await props.onSubmit(payload as any)
      props.onClose()
    } catch {
      setError('Failed to save todo. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-lg animate-scale-in border border-gray-100 dark:border-gray-700">
        {/* Header */}
        <div
          className="rounded-t-3xl p-5 flex items-center justify-between"
          style={{ background: `linear-gradient(135deg, ${form.color}22, ${form.color}11)`, borderBottom: `2px solid ${form.color}33` }}
        >
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: form.color }} />
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">
              {isEdit ? 'Edit Todo' : 'New Todo'}
            </h2>
          </div>
          <button
            type="button"
            onClick={props.onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Title */}
          <div>
            <input
              ref={titleRef}
              type="text"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              className="w-full px-4 py-3 text-base font-medium bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent text-gray-800 dark:text-gray-100 placeholder-gray-400"
              style={{ '--tw-ring-color': form.color } as React.CSSProperties}
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
          </div>

          {/* Description */}
          <textarea
            placeholder="Add a description (optional)…"
            value={form.description}
            onChange={e => set('description', e.target.value)}
            rows={2}
            className="w-full px-4 py-3 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-gray-700 dark:text-gray-300 placeholder-gray-400"
          />

          {/* Row: Priority + Category */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 block">Priority</label>
              <div className="grid grid-cols-2 gap-1">
                {(Object.keys(PRIORITY_CONFIG) as Priority[]).map(p => {
                  const cfg = PRIORITY_CONFIG[p]
                  const active = form.priority === p
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => set('priority', p)}
                      className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        active ? `${cfg.bg} ${cfg.color} ${cfg.border} shadow-sm` : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:border-gray-300'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                      {cfg.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 block">
                <span className="flex items-center gap-1"><Tag size={11} />Category</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Work, Personal"
                value={form.category}
                onChange={e => set('category', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-700 dark:text-gray-300"
              />
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-2 mb-1.5 block">
                <span className="flex items-center gap-1"><Calendar size={11} />Due Date</span>
              </label>
              <input
                type="date"
                value={form.due_date}
                onChange={e => set('due_date', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-700 dark:text-gray-300"
              />
            </div>
          </div>

          {/* Color */}
          <div>
            <button
              type="button"
              onClick={() => setShowColorPicker(v => !v)}
              className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <Palette size={12} />
              Color Label
              <span className="w-4 h-4 rounded-full border border-white shadow" style={{ backgroundColor: form.color }} />
            </button>
            {showColorPicker && (
              <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 animate-slide-in">
                <ColorPicker value={form.color} onChange={c => set('color', c)} />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={props.onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white rounded-xl shadow-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-60"
              style={{ backgroundColor: form.color }}
            >
              {submitting ? (
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <Plus size={16} />
              )}
              {isEdit ? 'Save Changes' : 'Add Todo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
