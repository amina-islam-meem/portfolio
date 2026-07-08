'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

export default function CPJourney() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [cfData, setCfData] = useState({
    rating: 'Loading...',
    maxRating: 'Loading...',
    rank: 'Loading...',
    solved: 'Loading...',
  })
  const [counts, setCounts] = useState({ easy: 0, medium: 0, hard: 0 })

  useEffect(() => {
    // Fetch Codeforces data
    const fetchCodeforcesData = async () => {
      try {
        const response = await fetch('https://codeforces.com/api/user.info?handles=amina_islam_meem')
        const data = await response.json()

        if (data.status === 'OK') {
          const user = data.result[0]
          setCfData({
            rating: user.rating || 'Unrated',
            maxRating: user.maxRating || 'N/A',
            rank: user.rank || 'Unrated',
            solved: 'Loading...',
          })

          // Fetch submission count
          const submissionsResponse = await fetch(
            'https://codeforces.com/api/user.status?handle=amina_islam_meem&from=1&count=10000'
          )
          const submissionsData = await submissionsResponse.json()

          if (submissionsData.status === 'OK') {
            const acceptedProblems = new Set()
            submissionsData.result.forEach((submission) => {
              if (submission.verdict === 'OK') {
                acceptedProblems.add(`${submission.problem.contestId}-${submission.problem.index}`)
              }
            })
            setCfData((prev) => ({ ...prev, solved: acceptedProblems.size }))
          }
        }
      } catch (error) {
        console.error('Error fetching Codeforces data:', error)
        setCfData({
          rating: 'N/A',
          maxRating: 'N/A',
          rank: 'N/A',
          solved: 'N/A',
        })
      }
    }

    fetchCodeforcesData()
  }, [])

  useEffect(() => {
    if (inView) {
      const targets = { easy: 150, medium: 200, hard: 50 }
      const duration = 2000
      const steps = 60
      const interval = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setCounts({
          easy: Math.floor(targets.easy * progress),
          medium: Math.floor(targets.medium * progress),
          hard: Math.floor(targets.hard * progress),
        })

        if (currentStep >= steps) {
          clearInterval(timer)
          setCounts(targets)
        }
      }, interval)

      return () => clearInterval(timer)
    }
  }, [inView])

  const cfChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Rating',
        data: [1200, 1250, 1180, 1300, 1350, 1400],
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(99, 102, 241, 0.1)',
        },
        ticks: {
          color: '#94a3b8',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
        },
      },
    },
  }

  const contests = [
    {
      platform: 'Codeforces',
      name: 'Div. 2 Round 1186',
      rank: 9344,
      change: '+10',
      icon: 'fas fa-code',
      color: 'purple',
    },
    {
      platform: 'CodeChef',
      name: 'Starters 228',
      rank: 737,
      change: '+37',
      icon: 'fas fa-trophy',
      color: 'amber',
    },
    {
      platform: 'Codeforces',
      name: 'Educational Round 186',
      rank: 5203,
      change: '-15',
      icon: 'fas fa-code',
      color: 'purple',
    },
  ]

  return (
    <section id="cp-journey" className="relative py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Competitive Programming Journey
          </h2>
          <p className="text-slate-400 text-lg">My achievements and progress in competitive programming</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Codeforces Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="card p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <i className="fas fa-code text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Codeforces</h3>
                  <a
                    href="https://codeforces.com/profile/amina_islam_meem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
                  >
                    @amina_islam_meem
                  </a>
                </div>
              </div>
              <a
                href="https://codeforces.com/profile/amina_islam_meem"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <i className="fas fa-external-link-alt text-xl"></i>
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Current Rating</span>
                <span className="text-2xl font-bold text-purple-400">{cfData.rating}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Max Rating</span>
                <span className="text-2xl font-bold text-blue-400">{cfData.maxRating}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Rank</span>
                <span className="text-xl font-bold text-green-400">{cfData.rank}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Problems Solved</span>
                <span className="text-xl font-bold text-pink-400">{cfData.solved}</span>
              </div>
            </div>

            <div className="mt-6 h-48">
              <Line data={cfChartData} options={chartOptions} />
            </div>
          </motion.div>

          {/* CodeChef Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="card p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                  <i className="fas fa-trophy text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">CodeChef</h3>
                  <a
                    href="https://www.codechef.com/users/mimon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 text-sm transition-colors"
                  >
                    @mimon
                  </a>
                </div>
              </div>
              <a
                href="https://www.codechef.com/users/mimon"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <i className="fas fa-external-link-alt text-xl"></i>
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Current Rating</span>
                <span className="text-2xl font-bold text-amber-400">1458</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Max Rating</span>
                <span className="text-2xl font-bold text-orange-400">1476</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Stars</span>
                <span className="text-xl font-bold text-yellow-400">2★</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl hover:bg-slate-900/70 transition-colors">
                <span className="text-slate-400">Global Rank</span>
                <span className="text-xl font-bold text-green-400">32020</span>
              </div>
            </div>

            <div className="mt-6 h-48">
              <Line
                data={{
                  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                  datasets: [
                    {
                      label: 'Rating',
                      data: [1400, 1450, 1500, 1480, 1550, 1600],
                      borderColor: '#f59e0b',
                      backgroundColor: 'rgba(245, 158, 11, 0.1)',
                      tension: 0.4,
                      fill: true,
                    },
                  ],
                }}
                options={chartOptions}
              />
            </div>
          </motion.div>
        </div>

        {/* Problem Solving Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/20 hover:border-green-500/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-check-circle text-xl text-white"></i>
              </div>
              <h4 className="text-lg font-semibold text-white">Easy Problems</h4>
            </div>
            <div className="text-3xl font-bold text-green-400 mb-2">{counts.easy}</div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: '75%' } : {}}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
              ></motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-2xl p-6 border border-yellow-500/20 hover:border-yellow-500/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-star text-xl text-white"></i>
              </div>
              <h4 className="text-lg font-semibold text-white">Medium Problems</h4>
            </div>
            <div className="text-3xl font-bold text-yellow-400 mb-2">{counts.medium}</div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: '60%' } : {}}
                transition={{ duration: 1, delay: 0.6 }}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full"
              ></motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-red-500/10 to-pink-500/10 rounded-2xl p-6 border border-red-500/20 hover:border-red-500/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-fire text-xl text-white"></i>
              </div>
              <h4 className="text-lg font-semibold text-white">Hard Problems</h4>
            </div>
            <div className="text-3xl font-bold text-red-400 mb-2">{counts.hard}</div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: '40%' } : {}}
                transition={{ duration: 1, delay: 0.7 }}
                className="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full"
              ></motion.div>
            </div>
          </motion.div>
        </div>

        {/* Contest Participation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl p-8 border border-purple-500/20"
        >
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <i className="fas fa-calendar-check text-purple-400"></i>
            Recent Contest Performances
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="py-3 px-4 text-slate-400 font-semibold">Platform</th>
                  <th className="py-3 px-4 text-slate-400 font-semibold">Contest Name</th>
                  <th className="py-3 px-4 text-slate-400 font-semibold">Rank</th>
                  <th className="py-3 px-4 text-slate-400 font-semibold">Rating Change</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                {contests.map((contest, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-2">
                        <i className={`${contest.icon} text-${contest.color}-400`}></i>
                        {contest.platform}
                      </span>
                    </td>
                    <td className="py-4 px-4">{contest.name}</td>
                    <td className="py-4 px-4 font-semibold text-green-400">{contest.rank}</td>
                    <td className="py-4 px-4">
                      <span className={contest.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}>
                        {contest.change}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}