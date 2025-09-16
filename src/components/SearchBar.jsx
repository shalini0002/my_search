import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiX } from 'react-icons/fi'

export function SearchBar({ value, onChange, onClear, onKeyDown, loading }) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  return (
    <div className={`search-bar ${focused ? 'focused' : ''}`}>
      <motion.div
        className="search-input-wrap pill"
        animate={{ boxShadow: focused ? '0 18px 50px rgba(3,5,14,0.45)' : '0 10px 28px rgba(3,5,14,0.28)' }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <FiSearch className="icon left" aria-hidden />
        <input
          ref={inputRef}
          className="search-input"
          type="text"
          placeholder="What are you looking for?"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label="Search"
          onKeyDown={onKeyDown}
        />
        <div className="right-actions">
          <AnimatePresence initial={false} mode="popLayout">
            {value && !loading && (
              <motion.button
                key="clear"
                className="icon-btn subtle"
                aria-label="Clear"
                onMouseDown={(e) => e.preventDefault()}
                onClick={onClear}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <FiX />
              </motion.button>
            )}
          </AnimatePresence>
          <motion.button
            className={`cta ${loading ? 'loading' : ''}`}
            aria-label="Search"
            onMouseDown={(e) => e.preventDefault()}
            whileTap={{ scale: 0.98 }}
          >
            {!loading ? <FiSearch /> : <span className="spinner" />}
          </motion.button>
        </div>
        <motion.span
          className="focus-ring"
          layoutId="focus-ring"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      </motion.div>
    </div>
  )
}


