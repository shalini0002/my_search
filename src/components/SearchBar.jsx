import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiX, FiMic } from 'react-icons/fi'

export function SearchBar({ value, onChange, onClear, onKeyDown }) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  return (
    <div className={`search-bar ${focused ? 'focused' : ''}`}>
      <motion.div
        className="search-input-wrap"
        animate={{ boxShadow: focused ? '0 12px 40px rgba(0,0,0,0.25)' : '0 8px 24px rgba(0,0,0,0.12)' }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <FiSearch className="icon left" aria-hidden />
        <input
          ref={inputRef}
          className="search-input"
          type="text"
          placeholder="Search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label="Search"
          onKeyDown={onKeyDown}
        />
        <div className="right-actions">
          <AnimatePresence initial={false} mode="popLayout">
            {value && (
              <motion.button
                key="clear"
                className="icon-btn"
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
            <motion.button
              key="mic"
              className="icon-btn"
              aria-label="Voice search"
              onMouseDown={(e) => e.preventDefault()}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20, delay: 0.02 }}
            >
              <FiMic />
            </motion.button>
          </AnimatePresence>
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


