'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-4">Oops! Something went wrong</h2>
        <p className="text-slate-400 mb-8">{error.message || 'An unexpected error occurred'}</p>
        <button onClick={() => reset()} className="btn-primary">
          Try again
        </button>
      </div>
    </div>
  )
}