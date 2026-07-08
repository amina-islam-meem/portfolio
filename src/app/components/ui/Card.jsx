'use client'

import { motion } from 'framer-motion'
import { forwardRef } from 'react'

const Card = forwardRef(
  (
    {
      children,
      variant = 'default',
      hover = true,
      className = '',
      onClick,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'rounded-2xl backdrop-blur-lg transition-all duration-300'

    const variants = {
      default:
        'bg-slate-800/50 border border-slate-700 hover:border-purple-500/50',
      glass:
        'bg-slate-900/40 border border-slate-700/50 hover:border-purple-500/30',
      gradient:
        'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700',
      solid: 'bg-slate-800 border border-slate-700',
      outline: 'bg-transparent border-2 border-slate-700 hover:border-purple-500',
    }

    const hoverEffects = hover
      ? 'hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1'
      : ''

    return (
      <motion.div
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${hoverEffects} ${className}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        onClick={onClick}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

Card.displayName = 'Card'

export default Card