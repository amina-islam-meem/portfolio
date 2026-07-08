'use client'

import { forwardRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Textarea = forwardRef(
  (
    {
      label,
      error,
      maxLength,
      showCount = false,
      className = '',
      containerClassName = '',
      rows = 4,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false)
    const currentLength = props.value?.length || 0

    return (
      <div className={`relative ${containerClassName}`}>
        {/* Floating Label */}
        {label && (
          <label
            className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 ${
              isFocused || props.value
                ? '-top-2.5 text-xs bg-slate-900 px-2 text-purple-400 font-medium'
                : 'top-3.5 text-sm text-slate-500'
            }`}
          >
            {label}
          </label>
        )}

        {/* Textarea */}
        <textarea
          ref={ref}
          rows={rows}
          maxLength={maxLength}
          className={`w-full px-4 py-3.5 bg-slate-800/50 border-2 rounded-xl outline-none transition-all duration-300 text-white resize-none ${
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
              : 'border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
          } ${className}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {/* Character Count & Error */}
        <div className="flex justify-between items-center mt-1">
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-red-400 text-xs flex items-center gap-1"
              >
                <i className="fas fa-exclamation-circle" />
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {showCount && maxLength && (
            <p
              className={`text-xs ml-auto ${
                currentLength > maxLength * 0.9
                  ? 'text-red-400'
                  : 'text-slate-500'
              }`}
            >
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

export default Textarea