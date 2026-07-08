'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [focusedField, setFocusedField] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errors, setErrors] = useState({})

  // Validate form fields
  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setFocusedField(null)

      setTimeout(() => setSubmitStatus(null), 6000)
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(null), 6000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      label: 'Email',
      value: 'amina.meem28@gmail.com',
      link: 'mailto:amina.meem28@gmail.com',
      bgColor: 'bg-purple-500/20',
      hoverBg: 'group-hover:bg-purple-500',
      iconColor: 'text-purple-400',
    },
    {
      icon: 'fas fa-map-marker-alt',
      label: 'Location',
      value: 'Cumilla, Bangladesh',
      link: null,
      bgColor: 'bg-pink-500/20',
      hoverBg: 'group-hover:bg-pink-500',
      iconColor: 'text-pink-400',
    },
    {
      icon: 'fab fa-github',
      label: 'GitHub',
      value: '@amina-islam-meem',
      link: 'https://github.com/amina-islam-meem',
      bgColor: 'bg-blue-500/20',
      hoverBg: 'group-hover:bg-blue-500',
      iconColor: 'text-blue-400',
    },
  ]

  const socialLinks = [
    {
      icon: 'fab fa-github',
      url: 'https://github.com/amina-islam-meem',
      label: 'GitHub',
      hoverColor: 'hover:bg-gray-600',
    },
    {
      icon: 'fas fa-code',
      url: 'https://codeforces.com/profile/amina_islam_meem',
      label: 'Codeforces',
      hoverColor: 'hover:bg-blue-600',
    },
    {
      icon: 'fas fa-trophy',
      url: 'https://www.codechef.com/users/mimon',
      label: 'CodeChef',
      hoverColor: 'hover:bg-amber-600',
    },
    {
      icon: 'fab fa-linkedin',
      url: 'https://www.linkedin.com/in/amina-islam-meem',
      label: 'LinkedIn',
      hoverColor: 'hover:bg-blue-700',
    },
    {
      icon: 'fab fa-twitter',
      url: '#',
      label: 'Twitter',
      hoverColor: 'hover:bg-sky-500',
    },
  ]

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm font-medium mb-4"
          >
            💬 Let&apos;s Connect
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Get In Touch</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Main Info Card */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-white mb-3">Let&apos;s talk about everything!</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Don&apos;t like forms? Send me an email or connect with me on social media. 👋
              </p>

              {/* Contact Details */}
              <div className="space-y-5">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="group"
                  >
                    {info.link ? (
                      <a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300"
                      >
                        <div
                          className={`w-12 h-12 ${info.bgColor} rounded-xl flex items-center justify-center ${info.hoverBg} transition-all duration-300 transform group-hover:scale-110`}
                        >
                          <i className={`${info.icon} ${info.iconColor} group-hover:text-white transition-colors`}></i>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                            {info.label}
                          </p>
                          <p className="text-white font-semibold group-hover:text-purple-400 transition-colors truncate">
                            {info.value}
                          </p>
                        </div>
                        <i className="fas fa-arrow-right text-slate-600 group-hover:text-purple-400 transform group-hover:translate-x-1 transition-all"></i>
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-3 rounded-xl">
                        <div className={`w-12 h-12 ${info.bgColor} rounded-xl flex items-center justify-center`}>
                          <i className={`${info.icon} ${info.iconColor}`}></i>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                            {info.label}
                          </p>
                          <p className="text-white font-semibold">{info.value}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="card p-8"
            >
              <h4 className="text-lg font-bold text-white mb-2">Follow Me</h4>
              <p className="text-slate-400 text-sm mb-6">Stay updated with my latest projects</p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-14 h-14 flex items-center justify-center rounded-full bg-slate-800/50 border border-purple-500/30 text-purple-400 hover:text-white hover:border-transparent ${social.hoverColor} transition-all duration-300 hover:shadow-lg`}
                    aria-label={social.label}
                  >
                    <i className={`${social.icon} text-lg`}></i>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="card p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <i className="fas fa-envelope text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Send a Message</h3>
                  <p className="text-slate-400 text-sm">Fill out the form below</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="relative">
                    <label
                      htmlFor="name"
                      className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 ${
                        focusedField === 'name' || formData.name
                          ? '-top-2.5 text-xs bg-slate-900 px-2 text-purple-400 font-medium'
                          : 'top-3.5 text-sm text-slate-500'
                      }`}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full px-4 py-3.5 bg-slate-800/50 border-2 rounded-xl outline-none transition-all duration-300 text-white ${
                        errors.name
                          ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
                      }`}
                    />
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="text-red-400 text-xs mt-1 ml-1 flex items-center gap-1"
                        >
                          <i className="fas fa-exclamation-circle"></i>
                          {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <label
                      htmlFor="email"
                      className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 ${
                        focusedField === 'email' || formData.email
                          ? '-top-2.5 text-xs bg-slate-900 px-2 text-purple-400 font-medium'
                          : 'top-3.5 text-sm text-slate-500'
                      }`}
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full px-4 py-3.5 bg-slate-800/50 border-2 rounded-xl outline-none transition-all duration-300 text-white ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
                      }`}
                    />
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="text-red-400 text-xs mt-1 ml-1 flex items-center gap-1"
                        >
                          <i className="fas fa-exclamation-circle"></i>
                          {errors.email}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Subject Input */}
                <div className="relative">
                  <label
                    htmlFor="subject"
                    className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 ${
                      focusedField === 'subject' || formData.subject
                        ? '-top-2.5 text-xs bg-slate-900 px-2 text-purple-400 font-medium'
                        : 'top-3.5 text-sm text-slate-500'
                    }`}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3.5 bg-slate-800/50 border-2 rounded-xl outline-none transition-all duration-300 text-white ${
                      errors.subject
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.subject && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-red-400 text-xs mt-1 ml-1 flex items-center gap-1"
                      >
                        <i className="fas fa-exclamation-circle"></i>
                        {errors.subject}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Message Textarea */}
                <div className="relative">
                  <label
                    htmlFor="message"
                    className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 ${
                      focusedField === 'message' || formData.message
                        ? '-top-2.5 text-xs bg-slate-900 px-2 text-purple-400 font-medium'
                        : 'top-3.5 text-sm text-slate-500'
                    }`}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3.5 bg-slate-800/50 border-2 rounded-xl outline-none transition-all duration-300 text-white resize-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
                    }`}
                  ></textarea>
                  <div className="flex justify-between items-center mt-1">
                    <AnimatePresence>
                      {errors.message && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="text-red-400 text-xs flex items-center gap-1"
                        >
                          <i className="fas fa-exclamation-circle"></i>
                          {errors.message}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    <p
                      className={`text-xs ml-auto ${
                        formData.message.length > 500 ? 'text-red-400' : 'text-slate-500'
                      }`}
                    >
                      {formData.message.length}/500
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Send Message</span>
                      <i className="fas fa-paper-plane relative z-10 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"></i>
                    </>
                  )}
                </button>

                {/* Status Messages */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="flex items-start gap-3 p-5 bg-green-500/10 border border-green-500/30 rounded-xl"
                    >
                      <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-check-circle text-green-400 text-lg"></i>
                      </div>
                      <div>
                        <p className="text-green-400 font-semibold">Message Sent Successfully!</p>
                        <p className="text-green-400/70 text-sm mt-1">
                          Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="flex items-start gap-3 p-5 bg-red-500/10 border border-red-500/30 rounded-xl"
                    >
                      <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-exclamation-triangle text-red-400 text-lg"></i>
                      </div>
                      <div>
                        <p className="text-red-400 font-semibold">Oops! Something went wrong</p>
                        <p className="text-red-400/70 text-sm mt-1">
                          Please try again later or reach out via email directly.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}