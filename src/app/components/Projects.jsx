'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      title: 'Tutorsync',
      description: 'TutorSync is a modern full-stack tutoring platform where students can explore available tutors, view detailed tutor profiles, book sessions, and manage their bookings with secure authentication and protected routes.',
      image: 'projects/tutorsync.png',
      tags: ['Next.js', 'Node.js','Express.js', 'MongoDB'],
      category: 'web',
      stars: 245,
      forks: 45,
      demoUrl: 'https://tutorsync-omega.vercel.app',
      githubUrl: 'https://github.com/amina-islam-meem/TutorSync-client',
    },
     {
      title: 'CP Solutions',
      description: 'Collection of all of my competitive programming solutions from codeforces.',
      image: 'projects/cf.png',
      tags: ['C++', 'Algorithms', 'DSA'],
      category: 'cp',
      stars: 312,
      forks: 67,
      demoUrl: '#',
      githubUrl: 'https://github.com/amina-islam-meem/Codeforces',
    },
    {
      title: 'GoGlobe',
      description: 'GoGlobe is a modern full-stack travel booking application where users can explore curated travel destinations, view detailed information, book trips, and manage their bookings — all with secure authentication.',
      image: 'projects/goglobe.png',
      tags: ['Next.js', 'React', 'Better Auth ','Node.js + Express','MongoDB'],
      category: 'web',
      stars: 203,
      forks: 41,
      demoUrl: 'https://goglobe-chi.vercel.app',
      githubUrl: 'https://github.com/amina-islam-meem/goglobe-client',
    },
    {
      title: 'Tiles Gallery',
      description: 'TileGallery is a modern, responsive web application designed for browsing, discovering, and managing a curated collection of beautiful tiles.',
      image: 'projects/tilegallery.png',
      tags: ['Next.js', 'Mongodb', 'Tailwind','Better Auth'],
      category: 'web',
      stars: 189,
      forks: 32,
      demoUrl: 'https://tiles-gallery-silk.vercel.app',
      githubUrl: 'https://github.com/amina-islam-meem/Tiles-gallery',
    },
    {
      title: 'GitHub Issue Tracker',
      description: 'A website that allows users to track and manage GitHub issues for their repositories.',
      image: 'projects/git-issue.png',
      tags: ['Html', 'Tailwind', 'JavaScript','API'],
      category: 'Web',
      stars: 156,
      forks: 28,
      demoUrl: 'https://amina-islam-meem.github.io/GitHub-Issue-Tracker',
      githubUrl: 'https://github.com/amina-islam-meem/GitHub-Issue-Tracker',
    },
   
    
  ]

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Website', value: 'web' },
    { label: 'Iot Based ', value: 'Iot' },
    { label: 'CP Solutions', value: 'cp' },
  ]

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="projects" className="relative py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Featured Projects</h2>
          <p className="text-slate-400 text-lg">Some of my recent work</p>
        </motion.div>

        {/* Project Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter.value
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-105'
                  : 'border-2 border-purple-500/30 text-slate-400 hover:border-purple-500 hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                className="group card overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  {project.image === 'gradient' ? (
                    <div className="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                      <i className="fas fa-code text-8xl text-white opacity-20"></i>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-4">
                      <a
                        href={project.demoUrl}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-purple-500 hover:text-white transition-all transform hover:scale-110"
                      >
                        <i className="fas fa-eye"></i>
                      </a>
                      <a
                        href={project.githubUrl}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-purple-500 hover:text-white transition-all transform hover:scale-110"
                      >
                        <i className="fab fa-github"></i>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-slate-400 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>
                      <i className="fas fa-star text-yellow-400 mr-1"></i>
                      {project.stars}
                    </span>
                    <span>
                      <i className="fas fa-code-branch text-purple-400 mr-1"></i>
                      {project.forks}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="https://github.com/amina-islam-meem"
            target="_blank"
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white hover:scale-105 transition-transform duration-300 inline-flex items-center gap-2"
          >
            View All Projects on GitHub
            <i className="fas fa-arrow-right"></i>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}