'use client'

import { useState, useEffect } from 'react'
import { storage } from '../utils'

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(initialValue)

  useEffect(() => {
    // Get from local storage by key
    const item = storage.get(key, initialValue)
    setStoredValue(item)
  }, [key, initialValue])

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      storage.set(key, valueToStore)
    } catch (error) {
      console.error('Error setting localStorage:', error)
    }
  }

  return [storedValue, setValue]
}