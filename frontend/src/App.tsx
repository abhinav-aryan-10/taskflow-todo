import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { Plus, Moon, Sun, RefreshCw, Zap } from 'lucide-react'
import { useTodos } from './hooks/useTodos'
import { StatsBar } from './components/StatsBar'
import { FilterBar } from './components/FilterBar'
import { TodoList } from './components/TodoList'
import { TodoForm } from './components/TodoForm'

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
    return false
  })
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  const {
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
  } = useTodos()

  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/30 font-sans transition-colors duration-300">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2500,
          style: {
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '500',
          },
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-none">TaskFlow</h1>
              <p className="text-xs text-gray-400 dark:text-gray-500 leading-none mt-0.5">Stay organized</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={refresh}
              className="p-2 rounded-xl text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
              title="Refresh"
            >
              <RefreshCw size={16} />
            </button>
            <button
              onClick={() => setDarkMode(v => !v)}
              className="p-2 rounded-xl text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
              title="Toggle theme"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">New Todo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Stats */}
        <StatsBar stats={stats} loading={statsLoading} />

        {/* Filters */}
        <FilterBar
          filters={filters}
          categories={categories}
          totalCount={todos.length}
          onUpdate={updateFilters}
          onReset={resetFilters}
          onBulkDeleteCompleted={bulkDeleteCompleted}
          completedCount={completedCount}
        />

        {/* Todo list */}
        <TodoList
          todos={todos}
          loading={loading}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
      </main>

      {/* New todo form modal */}
      {showForm && (
        <TodoForm
          mode="create"
          onSubmit={createTodo}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* Keyboard shortcut hint */}
      <div
        className="fixed bottom-4 right-4 hidden md:block"
        onClick={() => setShowForm(true)}
      >
        <button className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs text-gray-400 px-3 py-2 rounded-xl shadow-sm hover:shadow-md hover:text-indigo-600 transition-all">
          <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-gray-500 dark:text-gray-400 text-xs font-mono">N</kbd>
          New todo
        </button>
      </div>
    </div>
  )
}
