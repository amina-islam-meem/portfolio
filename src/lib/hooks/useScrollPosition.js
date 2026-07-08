'use client'

import { useState, useEffect } from 'react'

export function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const [scrollDirection, setScrollDirection] = useState('up')

  useEffect(() => {
    let lastScrollY = window.pageYOffset
    let ticking = false

    const updateScrollPosition = () => {
      const scrollY = window.pageYOffset

      setScrollPosition(scrollY)
      setScrollDirection(scrollY > lastScrollY ? 'down' : 'up')
      lastScrollY = scrollY > 0 ? scrollY : 0
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollPosition)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll)
    updateScrollPosition() // Initial call

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return {
    scrollPosition,
    scrollDirection,
    isAtTop: scrollPosition < 50,
    isAtBottom:
      scrollPosition + window.innerHeight >= document.documentElement.scrollHeight - 100,
  }
}