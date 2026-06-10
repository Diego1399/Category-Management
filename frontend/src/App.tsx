import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { Categories } from './pages/Categories'
import { Overview } from './pages/Overview'
import { SKUs } from './pages/SKUs'

const queryClient = new QueryClient()

type Page = 'overview' | 'categories' | 'skus'

const NAV: { id: Page; label: string }[] = [
  { id: 'overview', label: 'Dashboard' },
  { id: 'categories', label: 'Categorías' },
  { id: 'skus', label: 'SKUs' },
]

function App() {
  const [page, setPage] = useState<Page>('overview')

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <nav className="border-b border-gray-200 bg-white px-6 py-3">
          <div className="flex items-center gap-6">
            <span className="font-semibold text-gray-900">Category Management</span>
            <div className="flex gap-1">
              {NAV.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setPage(id)}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    page === id
                      ? 'bg-indigo-50 font-medium text-indigo-600'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl">
          {page === 'overview' && <Overview />}
          {page === 'categories' && <Categories />}
          {page === 'skus' && <SKUs />}
        </main>
      </div>
    </QueryClientProvider>
  )
}

export default App
