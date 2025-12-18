import { motion } from 'framer-motion';
import { useState } from 'react';

const Resume = () => {
  const [downloadFormat, setDownloadFormat] = useState('pdf');

  const resumeData = {
    personalInfo: {
      name: 'Your Full Name',
      title: 'Full-Stack Developer',
      email: 'your.email@example.com',
      phone: '+91 XXXXX XXXXX',
      location: 'Your City, India',
      website: 'https://yourportfolio.com',
      github: 'https://github.com/yourusername',
      linkedin: 'https://linkedin.com/in/yourprofile'
    },
    summary: 'Passionate Full-Stack Developer currently pursuing BCA (3rd year) with proven expertise in building production-ready web applications. Skilled in React.js, Node.js, and PHP with a demonstrated ability to transform ideas into scalable solutions. Currently developing Gi1 Super Verse, an ambitious super app unifying 30+ services. Strong problem-solver who bridges the gap between design and functionality.',
    experience: [
      {
        position: 'Full-Stack Developer',
        company: 'Gi1 Super Verse (Startup)',
        location: 'Remote',
        duration: 'Jan 2024 - Present',
        achievements: [
          'Architected and developed a unified super app platform connecting 30+ services using React.js frontend and Node.js backend',
          'Implemented real-time features with Socket.io for live notifications and chat functionality',
          'Designed scalable MongoDB database schemas handling complex user interactions across multiple service domains',
          'Built responsive UI using Tailwind CSS achieving 95+ Google Lighthouse scores',
          'Integrated Firebase for authentication and analytics tracking 1000+ daily active users'
        ]
      },
      {
        position: 'Backend Developer',
        company: 'Real-Time Chat Application Project',
        location: 'Personal Project',
        duration: 'Aug 2023 - Dec 2023',
        achievements: [
          'Developed real-time chat application using Express.js, Socket.io, and MongoDB serving 500+ users',
          'Implemented JWT authentication and message encryption for secure communications',
          'Created RESTful APIs with 40ms average response time and 99.9% uptime',
          'Built admin dashboard for user management and analytics',
          'Deployed on Firebase Hosting with automated CI/CD pipeline'
        ]
      },
      {
        position: 'Freelance Web Developer',
        company: 'Multiple Clients',
        location: 'India',
        duration: 'Jun 2023 - Present',
        achievements: [
          'Completed 5+ full-stack web projects for clients across e-commerce, SaaS, and service industries',
          'Delivered responsive websites increasing client conversions by average 20%',
          'Provided technical support and maintenance for deployed applications',
          'Collaborated with designers and product managers to translate requirements into technical solutions'
        ]
      }
    ],
    education: [
      {
        degree: 'Bachelor of Computer Applications (BCA)',
        school: 'Your University Name',
        location: 'Your City, India',
        duration: '2022 - 2025',
        details: 'Currently in 3rd year | CGPA: 7.8/10 | Focus: Full-Stack Web Development'
      }
    ],
    skills: {
      'Frontend Technologies': ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'Framer Motion'],
      'Backend Technologies': ['Node.js', 'Express.js', 'PHP', 'REST API Development', 'Socket.io', 'Real-time Communication'],
      'Databases': ['MongoDB', 'MySQL', 'Firebase Firestore', 'Database Design', 'Query Optimization'],
      'Tools & Platforms': ['Git/GitHub', 'Firebase', 'Postman', 'VS Code', 'npm', 'Vite', 'Docker (Basic)'],
      'Methodologies': ['Agile Development', 'Full-Stack Development', 'MERN Stack', 'Mobile Responsive Design', 'UI/UX Implementation']
    },
    projects: [
      {
        name: 'Gi1 Super Verse',
        description: 'Unified super app platform integrating 30+ essential services',
        technologies: 'React.js, Node.js, MongoDB, Express.js, Tailwind CSS, Firebase',
        link: 'https://www.gi1superverse.com',
        highlights: ['30+ integrated services', 'AI-powered Genie assistant', 'Real-time booking system', 'Payment integration']
      },
      {
        name: 'Real-Time Chat Application',
        description: 'Modern chat app with instant messaging and group chat features',
        technologies: 'React.js, Node.js, Socket.io, MongoDB, CSS3',
        link: 'https://chat.gi1superverse.com',
        highlights: ['Real-time messaging', 'Group chats', 'Online status', 'Typing indicators']
      },
      {
        name: 'Professional Portfolio Website',
        description: 'Animated portfolio with dark mode and Firebase integration',
        technologies: 'React.js, Firebase, Tailwind CSS, Framer Motion',
        link: 'https://yourportfolio.com',
        highlights: ['Smooth animations', 'Dark mode toggle', 'Contact form', 'Dynamic content']
      }
    ],
    certifications: [
      'Complete Web Development Bootcamp - Udemy',
      'React.js Advanced Concepts - Coursera',
      'Node.js & Express Complete Course - Udemy',
      'Firebase Mastery - Freecodecamp'
    ],
    languages: ['English (Fluent)', 'Hindi (Native)'],
    interests: ['Web Development', 'Startup Ecosystem', 'Open Source Contribution', 'Tech Blogging', 'UI/UX Design']
  };

  // Function to download resume as PDF
  const downloadResumePDF = () => {
    // You'll need to implement this with a library like jspdf or html2pdf
    alert('PDF download functionality will be implemented with html2pdf library');
  };

  // Function to download resume as DOCX
  const downloadResumeDOCX = () => {
    alert('DOCX download functionality will be implemented with docx library');
  };

  return (
    // <div className="min-h-screen bg-white dark:bg-gray-900 py-20 transition-colors duration-300">

    <div id="resume-content" className="min-h-screen bg-white dark:bg-gray-900 py-20 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Download Buttons */}
        <motion.div
          className="mb-8 flex gap-4 justify-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button
            onClick={downloadResumePDF}
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 flex items-center gap-2"
          >
            📄 Download as PDF
          </button>
          <button
            onClick={downloadResumeDOCX}
            className="px-6 py-3 border-2 border-primary text-primary dark:text-blue-400 rounded-lg hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition-colors duration-300 flex items-center gap-2"
          >
            📝 Download as Word
          </button>
        </motion.div>

        {/* Resume Content */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="border-b-2 border-primary dark:border-blue-400 pb-6 mb-6">
            <motion.h1
              className="text-4xl font-bold text-gray-900 dark:text-white mb-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {resumeData.personalInfo.name}
            </motion.h1>
            <motion.p
              className="text-xl text-primary dark:text-blue-400 font-semibold mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {resumeData.personalInfo.title}
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span>📧 {resumeData.personalInfo.email}</span>
              <span>📱 {resumeData.personalInfo.phone}</span>
              <span>📍 {resumeData.personalInfo.location}</span>
              <span>🌐 {resumeData.personalInfo.website}</span>
            </motion.div>
          </div>

          {/* Professional Summary */}
          <motion.section
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 flex items-center">
              <span className="text-primary dark:text-blue-400 mr-2">💼</span>
              Professional Summary
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {resumeData.summary}
            </p>
          </motion.section>

          {/* Experience */}
          <motion.section
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-primary dark:text-blue-400 mr-2">🚀</span>
              Professional Experience
            </h2>
            <div className="space-y-6">
              {resumeData.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  className="border-l-4 border-primary dark:border-blue-400 pl-4 pb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {exp.position}
                      </h3>
                      <p className="text-primary dark:text-blue-400 font-semibold">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 text-right">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {exp.location}
                  </p>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-gray-700 dark:text-gray-300 text-sm flex items-start">
                        <span className="text-primary dark:text-blue-400 mr-2">✓</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Education */}
          <motion.section
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-primary dark:text-blue-400 mr-2">🎓</span>
              Education
            </h2>
            <div className="space-y-4">
              {resumeData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="border-l-4 border-primary dark:border-blue-400 pl-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-primary dark:text-blue-400 font-semibold">
                    {edu.school}
                  </p>
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>{edu.location}</span>
                    <span>{edu.duration}</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mt-1 text-sm">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Skills */}
          <motion.section
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-primary dark:text-blue-400 mr-2">⚙️</span>
              Technical Skills
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(resumeData.skills).map(([category, skills], index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-50 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Featured Projects */}
          <motion.section
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-primary dark:text-blue-400 mr-2">💻</span>
              Featured Projects
            </h2>
            <div className="space-y-4">
              {resumeData.projects.map((project, index) => (
                <motion.div
                  key={index}
                  className="border-l-4 border-primary dark:border-blue-400 pl-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
                    {project.description}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                    <strong>Tech Stack:</strong> {project.technologies}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.highlights.map((highlight, idx) => (
                      <span key={idx} className="text-xs bg-green-50 dark:bg-gray-700 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-blue-400 text-sm font-semibold hover:underline"
                  >
                    View Project →
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Certifications */}
          <motion.section
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 flex items-center">
              <span className="text-primary dark:text-blue-400 mr-2">🏆</span>
              Certifications & Courses
            </h2>
            <ul className="space-y-2">
              {resumeData.certifications.map((cert, index) => (
                <li key={index} className="text-gray-700 dark:text-gray-300 text-sm flex items-start">
                  <span className="text-primary dark:text-blue-400 mr-2">✓</span>
                  {cert}
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Languages & Interests */}
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center">
                <span className="text-primary dark:text-blue-400 mr-2">🌍</span>
                Languages
              </h2>
              <ul className="space-y-1">
                {resumeData.languages.map((lang, index) => (
                  <li key={index} className="text-gray-700 dark:text-gray-300 text-sm">
                    • {lang}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center">
                <span className="text-primary dark:text-blue-400 mr-2">🎯</span>
                Interests
              </h2>
              <ul className="space-y-1">
                {resumeData.interests.map((interest, index) => (
                  <li key={index} className="text-gray-700 dark:text-gray-300 text-sm">
                    • {interest}
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Resume;
