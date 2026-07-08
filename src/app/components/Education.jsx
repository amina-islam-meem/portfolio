'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const educationData = [
    {
      period: '2023 - 2027',
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Bangladesh Army International University of Science and Technology (BAIUST)',
      grade: 'CGPA: 3.8/4.0',
      color: 'from-purple-500 to-pink-500',
      dotColor: 'bg-purple-500',
      achievements: [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Web Development',
        'Software Engineering',
      ],
    },
    {
      period: '2020 - 2021',
      degree: 'Higher Secondary Certificate',
      institution: 'Cumilla government womens college',
      grade: 'GPA: 5.00/5.00',
      color: 'from-pink-500 to-red-500',
      dotColor: 'bg-pink-500',
      achievements: ['Science Group', 'Mathematics, Physics, Chemistry', 'Programming Fundamentals'],
    },
    {
      period: '2018 - 2019',
      degree: 'Secondary School Certificate',
      institution: 'Ibne Taimiya school and college',
      grade: 'GPA: 5.00/5.00',
      color: 'from-green-500 to-emerald-500',
      dotColor: 'bg-green-500',
      achievements: ['Science Group', 'Academic Excellence Award'],
    },
  ]

  return (
    <section id="education" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Education</h2>
          <p className="text-slate-400 text-lg">My academic journey</p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block"></div>

            {/* Education Items */}
            <div className="space-y-12">
              {educationData.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative group"
                >
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Content - alternating sides */}
                    <div className={`${index % 2 === 0 ? 'md:text-right' : 'md:col-start-2'}`}>
                      <div
                        className={`inline-block bg-gradient-to-r ${edu.color} rounded-lg px-4 py-2 mb-4`}
                      >
                        <span className="text-sm font-semibold text-white">{edu.period}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                      <p className="text-purple-400 font-semibold mb-2">{edu.institution}</p>
                      <p className="text-slate-400">{edu.grade}</p>
                    </div>

                    {/* Achievements Card */}
                    <div
                      className={`${
                        index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'
                      }`}
                    >
                      <div className="card p-6 hover:scale-105 transition-all duration-300">
                        <ul className="space-y-2 text-slate-300">
                          {edu.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <i className="fas fa-check-circle text-green-400"></i>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div
                    className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${edu.dotColor} rounded-full border-4 border-slate-900 group-hover:scale-150 transition-transform duration-300 hidden md:block`}
                  ></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}