import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Database,
  Code,
  Palette,
  Github,
  Linkedin,
  Mail,
  Phone,
  ChevronDown,
  ExternalLink,
  Send,
  X
} from 'lucide-react';
import dashboardImg from '../imports/dashboard_screenshot.png';
import novamartImg from '../imports/Novamart_Customers_Analysis_Dashboard.jpg';
import chart5Img from '../imports/chart5_dashboard.png';

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const skills = [
    { name: 'Graphic Design', icon: Palette, color: 'from-violet-600 to-indigo-600' },
    { name: 'Data Analysis', icon: Database, color: 'from-slate-600 to-slate-700' },
    { name: 'Python', icon: Code, color: 'from-blue-600 to-cyan-700' },
    { name: 'SQL', icon: Database, color: 'from-gray-600 to-gray-700' },
    { name: 'AI Fundamentals', icon: Brain, color: 'from-purple-700 to-violet-800' },
  ];

  const projects = [
    {
      title: 'Rozee.pk Web Scraping',
      description: 'Automated data extraction system for job listings and market analysis',
      tags: ['Python', 'Web Scraping', 'Data Analysis'],
      image: dashboardImg,
    },
    {
      title: 'Novamart Dashboard',
      description: 'Interactive data visualization dashboard for business insights',
      tags: ['Python', 'Excel', 'Visualization'],
      image: novamartImg,
    },
    {
      title: 'Movie Success Analysis',
      description: 'Comprehensive data analysis and reporting on box office performance trends',
      tags: ['Python', 'SQL', 'Excel'],
      image: chart5Img,
    },
  ];

  const services = [
    {
      category: 'Data Science',
      items: ['Data Analysis & Reporting', 'Visualization Dashboards', 'Data Cleaning & Processing', 'AI Research Support']
    },
    {
      category: 'Graphic Design',
      items: ['Social Media & Poster Design', 'YouTube Thumbnails', 'Presentation Slides', 'Visual Content Creation']
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white font-['Inter']">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Sophisticated gradient background with animated mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
          {/* Animated gradient orbs */}
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-600/30 to-transparent rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-gradient-to-tl from-teal-600/30 to-transparent rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-cyan-600/20 to-transparent rounded-full blur-[100px]"
          />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

        {/* Radial gradient vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,6,23,0.8)_100%)]"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center max-w-5xl mx-auto"
        >
          {/* Decorative top accent */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mb-8"
          />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-7xl md:text-9xl mb-8 tracking-tight relative"
          >
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              Harmain Aziz
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-6"
          >
            <p className="text-2xl md:text-4xl bg-gradient-to-r from-blue-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent mb-2">
              Data Scientist & Graphic Designer
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Transforming data into insights and ideas into clean visuals
          </motion.p>

          {/* Decorative elements */}
          <div className="flex items-center justify-center gap-3 mb-12">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="h-[1px] w-12 bg-gradient-to-r from-transparent to-blue-400"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-teal-400"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="h-[1px] w-12 bg-gradient-to-l from-transparent to-teal-400"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex gap-6 justify-center flex-wrap"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg overflow-hidden transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 font-medium">View Projects</span>
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-4 border-2 border-blue-400/50 rounded-lg overflow-hidden transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-teal-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 font-medium">Contact Me</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-24"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="inline-block"
            >
              <ChevronDown className="w-8 h-8 text-blue-400/60" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-16 text-center tracking-tight">
              About Me
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="bg-gradient-to-br from-blue-900/30 to-blue-950/30 backdrop-blur-sm rounded-lg p-8 border border-blue-500/20"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl mb-3">Creative Designer</h3>
                <p className="text-gray-400 leading-relaxed">
                  Crafting modern, minimal visuals for social media, presentations, and brand identity using Canva and Photoshop.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="bg-gradient-to-br from-teal-900/30 to-cyan-950/30 backdrop-blur-sm rounded-lg p-8 border border-teal-500/20"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-600 to-cyan-600 flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl mb-3">Data Analyst</h3>
                <p className="text-gray-400 leading-relaxed">
                  Transforming raw data into actionable insights through Python, SQL, and visualization dashboards.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="bg-gradient-to-br from-purple-900/30 to-blue-950/30 backdrop-blur-sm rounded-lg p-8 border border-purple-500/20"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl mb-3">AI Enthusiast</h3>
                <p className="text-gray-400 leading-relaxed">
                  Applying fundamental AI concepts and productivity tools to deliver practical, AI-driven solutions.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-12 text-center tracking-tight">
              Skills & Expertise
            </h2>
            <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -3 }}
                  className="group relative bg-gradient-to-br from-slate-800/40 to-blue-900/30 backdrop-blur-sm rounded-lg p-8 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-200 w-[180px]"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} p-2.5 mb-4 group-hover:scale-105 transition-transform duration-200 mx-auto`}>
                    <skill.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-lg text-white text-center">{skill.name}</h3>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center max-w-4xl mx-auto">
              {['Python', 'SQL', 'Excel', 'Google Sheets', 'Canva', 'Photoshop', 'Pandas', 'AI Tools'].map((tool, index) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="bg-gradient-to-br from-slate-800/40 to-blue-900/20 rounded-lg p-4 border border-blue-500/20"
                >
                  <p className="text-gray-300 text-sm text-center">{tool}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-12 text-center tracking-tight">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  onClick={() => setSelectedImage(project.image)}
                  className="group relative overflow-hidden bg-gradient-to-br from-slate-800/60 to-blue-900/40 backdrop-blur-sm rounded-lg border border-blue-500/30 hover:border-teal-400/50 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative z-10 p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Code className="w-6 h-6 text-white" />
                      </div>
                      <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-teal-400 transition-colors" />
                    </div>
                    <h3 className="text-xl mb-3 text-white">{project.title}</h3>
                    <p className="text-gray-300 mb-6 leading-relaxed text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-200 rounded-md text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-12 text-center tracking-tight">
              Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.category}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="bg-gradient-to-br from-slate-800/60 to-blue-900/40 backdrop-blur-sm rounded-lg p-12 border border-blue-500/30"
                >
                  <h3 className="text-2xl mb-8 text-white tracking-tight">{service.category}</h3>
                  <ul className="space-y-4">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-4 text-gray-300">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-teal-400 mt-2"></div>
                        <span className="text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-12 text-center tracking-tight">
              Get In Touch
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <motion.a
                href="mailto:harmain.aziz.10@gmail.com"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 bg-gradient-to-br from-slate-800/60 to-blue-900/40 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30 hover:border-teal-400/50 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white">harmain.aziz.10@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                href="tel:03310209979"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 bg-gradient-to-br from-slate-800/60 to-blue-900/40 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30 hover:border-teal-400/50 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <p className="text-white">0331 020 9979</p>
                </div>
              </motion.a>
            </div>

            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-slate-800/60 to-blue-900/40 backdrop-blur-sm rounded-lg p-12 border border-blue-500/30">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-900/60 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-900/60 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/50 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-900/60 border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/50 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:from-blue-500 hover:to-teal-500 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </motion.button>
              </div>
            </form>

            <div className="flex justify-center gap-6 mt-12">
              <motion.a
                href="https://github.com/Pylot1012"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center hover:from-blue-500 hover:to-teal-500 transition-all duration-200"
              >
                <Github className="w-6 h-6 text-white" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/harmain-aziz-ah12aa10a2013/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center hover:from-blue-500 hover:to-teal-500 transition-all duration-200"
              >
                <Linkedin className="w-6 h-6 text-white" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-20 px-6 border-t border-blue-500/20 bg-gradient-to-b from-transparent to-slate-950/80">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-blue-600/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-teal-600/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-xl mb-4 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                Harmain Aziz
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Data Scientist & Graphic Designer crafting visual stories and data-driven insights.
              </p>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-gray-500 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">About</a></li>
                <li><a href="#skills" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">Skills</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">Projects</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-gray-500 mb-4">Connect</h4>
              <div className="space-y-2">
                <a href="mailto:harmain.aziz.10@gmail.com" className="block text-gray-400 hover:text-teal-400 transition-colors text-sm">
                  harmain.aziz.10@gmail.com
                </a>
                <a href="tel:03310209979" className="block text-gray-400 hover:text-teal-400 transition-colors text-sm">
                  0331 020 9979
                </a>
                <div className="flex gap-3 mt-4">
                  <a href="https://github.com/Pylot1012" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/harmain-aziz-ah12aa10a2013/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-blue-500/20 text-center">
            <p className="text-gray-500 text-sm">
              © 2026 Harmain Aziz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage}
              alt="Project preview"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}