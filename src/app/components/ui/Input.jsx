'use client'

import { forwardRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Input = forwardRef(
  (
    {
      label,
      error,
      icon,
      type = 'text',
      className = '',
      containerClassName = '',
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const inputType = type === 'password' && showPassword ? 'text' : type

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

        {/* Icon */}
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
            {icon}
          </div>
        )}

        {/* Input */}
        <input
          ref={ref}
          type={inputType}
          className={`w-full px-4 py-3.5 bg-slate-800/50 border-2 rounded-xl outline-none transition-all duration-300 text-white ${
            icon ? 'pl-12' : ''
          } ${
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
              : 'border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
          } ${className}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {/* Password Toggle */}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
          </button>
        )}

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-red-400 text-xs mt-1 ml-1 flex items-center gap-1"
            >
              <i className="fas fa-exclamation-circle" />
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input