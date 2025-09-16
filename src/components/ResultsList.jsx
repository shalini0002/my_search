import { motion, AnimatePresence } from 'framer-motion'

export function ResultsList({ items, query, activeIndex = -1 }) {
  return (
    <div className="results" role="list">
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => (
          <motion.a
            key={item.id}
            href={item.href || '#'}
            className="result-card"
            role="listitem"
            tabIndex={0}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24, delay: index * 0.04 }}
            style={activeIndex === index ? { outline: '2px solid rgba(124,140,255,0.45)' } : undefined}
          >
            <div className={`badge type-${item.type.toLowerCase()}`}>{item.type}</div>
            <div className="title" dangerouslySetInnerHTML={{ __html: highlight(item.title, query) }} />
            {item.subtitle && (
              <div className="subtitle" dangerouslySetInnerHTML={{ __html: highlight(item.subtitle, query) }} />
            )}
            {item.tags && (
              <div className="tags">
                {item.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            )}
          </motion.a>
        ))}
      </AnimatePresence>
    </div>
  )
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function highlight(text, q) {
  if (!q || !q.trim()) return text
  try {
    const pattern = new RegExp(`(${escapeRegExp(q)})`, 'ig')
    return text.replace(pattern, '<mark>$1</mark>')
  } catch {
    return text
  }
}


