import axios from 'axios'
import type { Todo, TodoCreate, TodoUpdate, TodoStats, Priority } from '../types'

const api = axios.create({
  baseURL: '/todos',
  headers: { 'Content-Type': 'application/json' },
})

export interface FetchTodosParams {
  skip?: number
  limit?: number
  completed?: boolean | null
  priority?: Priority | null
  category?: string | null
  search?: string
  sort_by?: string
  sort_order?: string
}

export const todosApi = {
  list: async (params: FetchTodosParams = {}): Promise<Todo[]> => {
    const cleanParams: Record<string, string | number | boolean> = {}
    if (params.skip !== undefined) cleanParams.skip = params.skip
    if (params.limit !== undefined) cleanParams.limit = params.limit
    if (params.completed !== null && params.completed !== undefined) cleanParams.completed = params.completed
    if (params.priority) cleanParams.priority = params.priority
    if (params.category) cleanParams.category = params.category
    if (params.search) cleanParams.search = params.search
    if (params.sort_by) cleanParams.sort_by = params.sort_by
    if (params.sort_order) cleanParams.sort_order = params.sort_order
    const res = await api.get<Todo[]>('', { params: cleanParams })
    return res.data
  },

  get: async (id: number): Promise<Todo> => {
    const res = await api.get<Todo>(`/${id}`)
    return res.data
  },

  create: async (todo: TodoCreate): Promise<Todo> => {
    const res = await api.post<Todo>('', todo)
    return res.data
  },

  update: async (id: number, todo: TodoUpdate): Promise<Todo> => {
    const res = await api.put<Todo>(`/${id}`, todo)
    return res.data
  },

  toggle: async (id: number): Promise<Todo> => {
    const res = await api.patch<Todo>(`/${id}/toggle`)
    return res.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/${id}`)
  },

  stats: async (): Promise<TodoStats> => {
    const res = await api.get<TodoStats>('/stats')
    return res.data
  },

  categories: async (): Promise<string[]> => {
    const res = await api.get<string[]>('/categories')
    return res.data
  },

  bulkDeleteCompleted: async (): Promise<{ deleted: number }> => {
    const res = await api.delete<{ deleted: number }>('')
    return res.data
  },
}
