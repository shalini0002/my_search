import { useEffect, useMemo, useState } from 'react'
import './index.css'
import './App.css'
import './search.css'
import { SearchBar } from './components/SearchBar.jsx'
import { FilterChips } from './components/FilterChips.jsx'
import { ResultsList } from './components/ResultsList.jsx'
import { SkeletonResult } from './components/SkeletonResult.jsx'
import dataJson from './data/searchData.json'
import { fuzzyMatch } from './utils/fuzzyMatch.js'
import { useDebounce } from './hooks/useDebounce.js'

function App() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [loading, setLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const debouncedQuery = useDebounce(query, 250)

  const categories = useMemo(() => ['All', 'Product', 'Article', 'User', 'Tag'], [])

  useEffect(() => {
    if (query.trim().length === 0) {
      setLoading(false)
      return
    }
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [debouncedQuery])

  const filteredData = useMemo(() => {
    const base = activeFilter === 'All' ? dataJson : dataJson.filter(i => i.type === activeFilter)
    if (!debouncedQuery.trim()) return base.slice(0, 8)
    const results = base
      .map(item => ({
        item,
        score: Math.max(
          fuzzyMatch(debouncedQuery, item.title),
          fuzzyMatch(debouncedQuery, item.subtitle || ''),
          fuzzyMatch(debouncedQuery, item.tags?.join(' ') || '')
        )
      }))
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(r => r.item)
    return results.slice(0, 8)
  }, [debouncedQuery, activeFilter])

  function handleKeyDown(e) {
    if (['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, Math.max(0, filteredData.length - 1)))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, -1))
      } else if (e.key === 'Enter') {
        if (activeIndex >= 0 && filteredData[activeIndex]) {
          const href = filteredData[activeIndex].href || '#'
          window.location.assign(href)
        }
      } else if (e.key === 'Escape') {
        setActiveIndex(-1)
      }
    }
  }

  return (
    <div className="page">
      <div className="search-shell">
        <SearchBar
          value={query}
          onChange={setQuery}
          onClear={() => setQuery('')}
          onKeyDown={handleKeyDown}
          loading={loading}
        />
        <FilterChips
          categories={categories}
          active={activeFilter}
          onChange={setActiveFilter}
        />
      </div>

      <div className="results-shell">
        {loading ? (
          <SkeletonResult count={6} />
        ) : (
          <ResultsList
            items={filteredData}
            query={debouncedQuery}
            activeIndex={activeIndex}
          />
        )}
        {!loading && filteredData.length === 0 && (
          <div className="empty-state" role="status" aria-live="polite">
            <div className="empty-emoji">🔍</div>
            <div className="empty-title">No results found</div>
            <div className="empty-sub">Try different keywords or filters</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
