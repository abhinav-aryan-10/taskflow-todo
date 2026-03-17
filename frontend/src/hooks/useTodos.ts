import { useState, useEffect, useCallback } from 'react'
import { todosApi } from '../api/todos'
import type { Todo, TodoCreate, TodoUpdate, TodoStats, TodoFilters } from '../types'
import toast from 'react-hot-toast'

const DEFAULT_FILTERS: TodoFilters = {
  search: '',
  completed: null,
  priority: null,
  category: null,
  sort_by: 'created_at',
  sort_order: 'desc',
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [stats, setStats] = useState<TodoStats | null>(null)
  const [categories, setCategories] = useState<string[]>([])
  const [filters, setFilters] = useState<TodoFilters>(DEFAULT_FILTERS)
  const [loading, setLoading] = useState(false)
  const [statsLoading, setStatsLoading] = useState(false)

  const fetchTodos = useCallback(async () => {
    setLoading(true)
    try {
      const data = await todosApi.list({
        completed: filters.completed,
        priority: filters.priority,
        category: filters.category,
        search: filters.search || undefined,
        sort_by: filters.sort_by,
        sort_order: filters.sort_order,
      })
      setTodos(data)
    } catch {
      toast.error('Failed to load todos')
    } finally {
      setLoading(false)
    }
  }, [filters])

  const fetchStats = useCallback(async () => {
    setStatsLoading(true)
    try {
      const [s, cats] = await Promise.all([todosApi.stats(), todosApi.categories()])
      setStats(s)
      setCategories(cats)
    } catch {
      // silent
    } finally {
      setStatsLoading(false)
    }
  }, [])

  useEffect(() => { fetchTodos() }, [fetchTodos])
  useEffect(() => { fetchStats() }, [fetchStats])

  const refresh = useCallback(() => {
    fetchTodos()
    fetchStats()
  }, [fetchTodos, fetchStats])

  const createTodo = useCallback(async (data: TodoCreate) => {
    const todo = await todosApi.create(data)
    setTodos(prev => [todo, ...prev])
    toast.success('Todo created!')
    fetchStats()
    return todo
  }, [fetchStats])

  const updateTodo = useCallback(async (id: number, data: TodoUpdate) => {
    const updated = await todosApi.update(id, data)
    setTodos(prev => prev.map(t => t.id === id ? updated : t))
    toast.success('Todo updated!')
    fetchStats()
    return updated
  }, [fetchStats])

  const toggleTodo = useCallback(async (id: number) => {
    const updated = await todosApi.toggle(id)
    setTodos(prev => prev.map(t => t.id === id ? updated : t))
    fetchStats()
    return updated
  }, [fetchStats])

  const deleteTodo = useCallback(async (id: number) => {
    await todosApi.delete(id)
    setTodos(prev => prev.filter(t => t.id !== id))
    toast.success('Todo deleted')
    fetchStats()
  }, [fetchStats])

  const bulkDeleteCompleted = useCallback(async () => {
    const res = await todosApi.bulkDeleteCompleted()
    toast.success(`Cleared ${res.deleted} completed todos`)
    refresh()
  }, [refresh])

  const updateFilters = useCallback((patch: Partial<TodoFilters>) => {
    setFilters(prev => ({ ...prev, ...patch }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS)
  }, [])

  return {
    todos,
    stats,
    categories,
    filters,
    loading,
    statsLoading,
    createTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    bulkDeleteCompleted,
    updateFilters,
    resetFilters,
    refresh,
  }
}
