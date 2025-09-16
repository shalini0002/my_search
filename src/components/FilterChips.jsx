import { motion } from 'framer-motion'

export function FilterChips({ categories, active, onChange }) {
  return (
    <div className="filters" role="tablist" aria-label="Search filters">
      <div className="chips">
        {categories.map((cat) => {
          const isActive = active === cat
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              className={`chip ${isActive ? 'active' : ''}`}
              onClick={() => onChange(cat)}
            >
              {cat}
              {isActive && (
                <motion.span
                  layoutId="chip-underline"
                  className="chip-underline"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}


