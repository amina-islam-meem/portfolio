'use client'

import { useState, useEffect } from 'react'

export function useTypingEffect(texts, typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[currentIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Typing
          setDisplayText(currentText.substring(0, displayText.length + 1))

          if (displayText === currentText) {
            setTimeout(() => setIsDeleting(true), pauseTime)
          }
        } else {
          // Deleting
          setDisplayText(currentText.substring(0, displayText.length - 1))

          if (displayText === '') {
            setIsDeleting(false)
            setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentIndex, texts, typingSpeed, deletingSpeed, pauseTime])

  return displayText
}