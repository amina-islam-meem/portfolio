/**
 * Utility functions for the portfolio
 */

/**
 * Fetch Codeforces user information
 */
export async function fetchCodeforcesData(handle) {
  try {
    const response = await fetch(
      `https://codeforces.com/api/user.info?handles=${handle}`,
      {
        next: { revalidate: 3600 }, // Revalidate every hour
      }
    )
    const data = await response.json()

    if (data.status === 'OK') {
      return {
        rating: data.result[0].rating || 'Unrated',
        maxRating: data.result[0].maxRating || 'N/A',
        rank: data.result[0].rank || 'Unrated',
        maxRank: data.result[0].maxRank || 'N/A',
        avatar: data.result[0].avatar || data.result[0].titlePhoto,
        contribution: data.result[0].contribution || 0,
      }
    }
    throw new Error('Failed to fetch Codeforces data')
  } catch (error) {
    console.error('Codeforces API Error:', error)
    return {
      rating: 'N/A',
      maxRating: 'N/A',
      rank: 'N/A',
      maxRank: 'N/A',
      avatar: null,
      contribution: 0,
    }
  }
}

/**
 * Fetch Codeforces submission count
 */
export async function fetchCodeforcesSubmissions(handle) {
  try {
    const response = await fetch(
      `https://codeforces.com/api/user.status?handle=${handle}&from=1&count=10000`,
      {
        next: { revalidate: 3600 },
      }
    )
    const data = await response.json()

    if (data.status === 'OK') {
      const acceptedProblems = new Set()
      const problemsByDifficulty = {
        easy: 0,
        medium: 0,
        hard: 0,
      }

      data.result.forEach((submission) => {
        if (submission.verdict === 'OK') {
          const problemKey = `${submission.problem.contestId}-${submission.problem.index}`
          acceptedProblems.add(problemKey)

          // Categorize by rating
          const rating = submission.problem.rating || 0
          if (rating < 1400) problemsByDifficulty.easy++
          else if (rating < 1900) problemsByDifficulty.medium++
          else problemsByDifficulty.hard++
        }
      })

      return {
        totalSolved: acceptedProblems.size,
        ...problemsByDifficulty,
        submissions: data.result.length,
      }
    }
    return { totalSolved: 0, easy: 0, medium: 0, hard: 0, submissions: 0 }
  } catch (error) {
    console.error('Codeforces Submissions API Error:', error)
    return { totalSolved: 0, easy: 0, medium: 0, hard: 0, submissions: 0 }
  }
}

/**
 * Fetch Codeforces contest history
 */
export async function fetchCodeforcesContests(handle) {
  try {
    const response = await fetch(
      `https://codeforces.com/api/user.rating?handle=${handle}`,
      {
        next: { revalidate: 3600 },
      }
    )
    const data = await response.json()

    if (data.status === 'OK') {
      return data.result.slice(-10).map((contest) => ({
        contestName: contest.contestName,
        rank: contest.rank,
        oldRating: contest.oldRating,
        newRating: contest.newRating,
        ratingChange: contest.newRating - contest.oldRating,
      }))
    }
    return []
  } catch (error) {
    console.error('Codeforces Contests API Error:', error)
    return []
  }
}

/**
 * Format number with commas
 */
export function formatNumber(num) {
  if (num === undefined || num === null) return '0'
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * Format date
 */
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Validate email
 */
export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(String(email).toLowerCase())
}

/**
 * Validate form data
 */
export function validateContactForm(data) {
  const errors = {}

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters'
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Scroll to element smoothly
 */
export function scrollToElement(elementId) {
  const element = document.getElementById(elementId)
  if (element) {
    const offsetTop = element.offsetTop - 80 // Account for fixed navbar
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth',
    })
  }
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.error('Failed to copy:', error)
    // Fallback for older browsers
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.style.position = 'fixed'
    textArea.style.opacity = '0'
    document.body.appendChild(textArea)
    textArea.focus()
    textArea.select()
    try {
      document.execCommand('copy')
      document.body.removeChild(textArea)
      return true
    } catch (err) {
      document.body.removeChild(textArea)
      return false
    }
  }
}

/**
 * Get reading time for blog posts
 */
export function getReadingTime(text, wordsPerMinute = 200) {
  const wordCount = text.trim().split(/\s+/).length
  const minutes = Math.ceil(wordCount / wordsPerMinute)
  return minutes
}

/**
 * Debounce function
 */
export function debounce(func, wait = 300) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle function
 */
export function throttle(func, limit = 100) {
  let inThrottle
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Generate random ID
 */
export function generateId() {
  return Math.random().toString(36).substring(2, 9)
}

/**
 * Truncate text
 */
export function truncate(text, maxLength = 100) {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Get contrast color (for accessibility)
 */
export function getContrastColor(hexColor) {
  const r = parseInt(hexColor.slice(1, 3), 16)
  const g = parseInt(hexColor.slice(3, 5), 16)
  const b = parseInt(hexColor.slice(5, 7), 16)
  const yiq = (r * 299 + g * 587 + b * 114) / 1000
  return yiq >= 128 ? '#000000' : '#FFFFFF'
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value, total) {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

/**
 * Sort array by property
 */
export function sortBy(array, property, order = 'asc') {
  return [...array].sort((a, b) => {
    if (order === 'asc') {
      return a[property] > b[property] ? 1 : -1
    }
    return a[property] < b[property] ? 1 : -1
  })
}

/**
 * Group array by property
 */
export function groupBy(array, property) {
  return array.reduce((acc, obj) => {
    const key = obj[property]
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(obj)
    return acc
  }, {})
}

/**
 * Check if element is in viewport
 */
export function isInViewport(element) {
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}

/**
 * Generate chart data for CP journey
 */
export function generateChartData(contests) {
  const labels = contests.map((c, i) => `Contest ${i + 1}`)
  const ratings = contests.map((c) => c.newRating)

  return {
    labels,
    datasets: [
      {
        label: 'Rating',
        data: ratings,
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  }
}

/**
 * Get rating color (Codeforces style)
 */
export function getRatingColor(rating) {
  if (rating >= 3000) return '#ff0000' // Legendary Grandmaster
  if (rating >= 2600) return '#ff0000' // International Grandmaster
  if (rating >= 2400) return '#ff8c00' // Grandmaster
  if (rating >= 2300) return '#ff8c00' // International Master
  if (rating >= 2100) return '#aa00aa' // Master
  if (rating >= 1900) return '#aa00aa' // Candidate Master
  if (rating >= 1600) return '#0000ff' // Expert
  if (rating >= 1400) return '#03a89e' // Specialist
  if (rating >= 1200) return '#008000' // Pupil
  return '#808080' // Newbie
}

/**
 * Format rating with color
 */
export function formatRating(rating) {
  return {
    value: rating,
    color: getRatingColor(rating),
  }
}

/**
 * Parse URL parameters
 */
export function parseQueryParams(search) {
  const params = new URLSearchParams(search)
  const result = {}
  for (const [key, value] of params) {
    result[key] = value
  }
  return result
}

/**
 * Local storage helpers
 */
export const storage = {
  get: (key, defaultValue = null) => {
    if (typeof window === 'undefined') return defaultValue
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return defaultValue
    }
  },

  set: (key, value) => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  },

  remove: (key) => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing from localStorage:', error)
    }
  },

  clear: () => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.clear()
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  },
}