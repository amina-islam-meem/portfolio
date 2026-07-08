'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [counts, setCounts] = useState({ problems: 0, projects: 0, commits: 0 })

  useEffect(() => {
    if (inView) {
      const targets = { problems: 700, projects: 15, commits: 300 }
      const duration = 2000
      const steps = 60
      const interval = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setCounts({
          problems: Math.floor(targets.problems * progress),
          projects: Math.floor(targets.projects * progress),
          commits: Math.floor(targets.commits * progress),
        })

        if (currentStep >= steps) {
          clearInterval(timer)
          setCounts(targets)
        }
      }, interval)

      return () => clearInterval(timer)
    }
  }, [inView])

  const stats = [
    { label: 'Problems Solved', value: counts.problems, color: 'text-purple-400' },
    { label: 'Projects', value: counts.projects, color: 'text-pink-400' },
    { label: 'GitHub Commits', value: counts.commits, color: 'text-green-400' },
  ]

  return (
    <section id="about" className="relative py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">About Me</h2>
          <p className="text-slate-400 text-lg">Get to know me better</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 transform rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
              <img
                src="/images/profile.jpg"
                alt="Amina Islam Meem"
                onError={(e) => {
                  e.target.src =
                    'https://ui-avatars.com/api/?name=Amina+Islam+Meem&size=500&background=6366f1&color=fff&bold=true&font-size=0.35'
                }}
                className="relative rounded-2xl transform -rotate-6 group-hover:-rotate-12 transition-transform duration-500 shadow-2xl w-full"
              />
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-4 shadow-lg"
            >
              <i className="fas fa-code text-3xl text-white"></i>
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-4 shadow-lg"
            >
              <i className="fas fa-laptop-code text-3xl text-white"></i>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold gradient-text">Hi there! 👋</h3>

            <p className="text-lg text-slate-300 leading-relaxed">
              I&apos;m <span className="text-purple-400 font-semibold">Amina Islam Meem</span>, a
              passionate Full Stack Developer and Competitive Programmer. I love building elegant
              solutions to complex problems and creating user-friendly applications that make a
              difference.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              With expertise in modern web technologies and a strong foundation in algorithms and
              data structures, I specialize in creating responsive, accessible, and performant
              applications. I&apos;m constantly learning and exploring new technologies to stay at
              the forefront of development.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me solving problems on competitive
              programming platforms, contributing to open-source projects, or sharing my knowledge
              with the developer community.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300"
                >
                  <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}+</div>
                  <div className="text-sm text-slate-400 mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <Link
                href="https://github.com/amina-islam-meem"
                target="_blank"
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white hover:scale-105 transition-transform duration-300"
              >
                <i className="fab fa-github mr-2"></i>
                Visit GitHub
              </Link>
              <Link
                href="#contact"
                className="px-8 py-3 border-2 border-purple-500 rounded-full font-semibold text-white hover:bg-purple-500/10 transition-all duration-300"
              >
                Download CV
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}