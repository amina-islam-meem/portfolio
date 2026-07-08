/**
 * API utilities for fetching external data
 */

const API_CACHE = new Map()
const CACHE_DURATION = 3600000 // 1 hour in milliseconds

/**
 * Fetch with caching
 */
async function fetchWithCache(url, cacheKey, options = {}) {
  const cached = API_CACHE.get(cacheKey)
  const now = Date.now()

  if (cached && now - cached.timestamp < CACHE_DURATION) {
    return cached.data
  }

  try {
    const response = await fetch(url, options)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()

    API_CACHE.set(cacheKey, { data, timestamp: now })
    return data
  } catch (error) {
    console.error(`Error fetching ${url}:`, error)
    throw error
  }
}

/**
 * Codeforces API
 */
export const codeforcesAPI = {
  getUserInfo: async (handle) => {
    const url = `https://codeforces.com/api/user.info?handles=${handle}`
    return fetchWithCache(url, `cf-user-${handle}`)
  },

  getUserStatus: async (handle, count = 10000) => {
    const url = `https://codeforces.com/api/user.status?handle=${handle}&from=1&count=${count}`
    return fetchWithCache(url, `cf-status-${handle}`)
  },

  getUserRating: async (handle) => {
    const url = `https://codeforces.com/api/user.rating?handle=${handle}`
    return fetchWithCache(url, `cf-rating-${handle}`)
  },

  getContestList: async () => {
    const url = 'https://codeforces.com/api/contest.list'
    return fetchWithCache(url, 'cf-contests')
  },
}

/**
 * GitHub API
 */
export const githubAPI = {
  getUserRepos: async (username) => {
    const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
    return fetchWithCache(url, `gh-repos-${username}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    })
  },

  getUserInfo: async (username) => {
    const url = `https://api.github.com/users/${username}`
    return fetchWithCache(url, `gh-user-${username}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    })
  },

  getUserContributions: async (username) => {
    // This requires GitHub GraphQL API
    const url = 'https://api.github.com/graphql'
    const query = `
      query {
        user(login: "${username}") {
          contributionsCollection {
            contributionCalendar {
              totalContributions
            }
          }
        }
      }
    `
    // Note: This requires a GitHub token
    return { totalContributions: 0 } // Placeholder
  },
}

/**
 * Send contact form email
 */
export async function sendContactEmail(formData) {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })

    if (!response.ok) {
      throw new Error('Failed to send email')
    }

    return await response.json()
  } catch (error) {
    console.error('Error sending email:', error)
    throw error
  }
}

/**
 * Subscribe to newsletter
 */
export async function subscribeNewsletter(email) {
  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    })

    if (!response.ok) {
      throw new Error('Failed to subscribe')
    }

    return await response.json()
  } catch (error) {
    console.error('Error subscribing:', error)
    throw error
  }
}

/**
 * Clear API cache
 */
export function clearAPICache() {
  API_CACHE.clear()
}