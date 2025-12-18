// import ProjectCard from '../ui/ProjectCard';

// const Projects = () => {
//   // Your projects data
//   const projectsData = [
//     {
//       id: 1,
//       title: 'Gi1 Super Verse',
//       description: 'An ambitious super app platform unifying 30+ essential services into one seamless experience. Everything for everyone in a single, socialized, professional app—from e-commerce to real estate, education to entertainment.',
//       techStack: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS', 'REST API'],
//       features: [
//         'Unified platform for 30+ services',
//         'AI-powered Genie assistant for voice/text commands',
//         'Integrated payment and rewards system',
//         'Real-time booking and shopping features',
//         'Modular architecture for scalability'
//       ],
//       liveUrl: 'https://www.gi1superverse.com',
//       githubUrl: '', // Add if you have GitHub repo
//       status: 'Live',
//       featured: true,
//       image: null // Add image URL when you have one
//     },
//     {
//       id: 2,
//       title: 'Real-Time Chat Application',
//       description: 'A modern, real-time chat application built with Socket.io enabling instant messaging, group chats, and online status tracking. Features include message notifications, typing indicators, and responsive design.',
//       techStack: ['React.js', 'Node.js', 'Socket.io', 'MongoDB', 'Express.js', 'CSS3'],
//       features: [
//         'Real-time messaging with Socket.io',
//         'Group chat functionality',
//         'Online/offline user status',
//         'Typing indicators and read receipts',
//         'Responsive and mobile-friendly'
//       ],
//       liveUrl: 'https://chat.gi1superverse.com',
//       githubUrl: '', // Add your GitHub URL
//       status: 'Live',
//       featured: true,
//       image: null
//     },
//     {
//       id: 3,
//       title: 'E-Commerce Platform',
//       description: 'A full-featured e-commerce solution with product management, shopping cart, secure checkout, and admin dashboard. Built with modern web technologies for optimal performance.',
//       techStack: ['React.js', 'Node.js', 'MySQL', 'PHP', 'Tailwind CSS', 'REST API'],
//       features: [
//         'Product catalog with search and filters',
//         'Shopping cart and checkout system',
//         'Admin dashboard for inventory management',
//         'Order tracking and management',
//         'Responsive design for all devices'
//       ],
//       liveUrl: '', // Add when ready
//       githubUrl: '', // Add your GitHub URL
//       status: 'In Development',
//       featured: false,
//       image: null
//     },
//     {
//       id: 4,
//       title: 'Portfolio Website',
//       description: 'A professional portfolio website with dynamic content management through Firebase, showcasing projects, skills, and experience with a premium, responsive design.',
//       techStack: ['React.js', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
//       features: [
//         'Dynamic content from Firestore',
//         'Contact form with Firebase integration',
//         'Smooth animations and transitions',
//         'Dark mode support',
//         'SEO optimized'
//       ],
//       liveUrl: '', // Your portfolio URL
//       githubUrl: '', // Add your GitHub URL
//       status: 'In Development',
//       featured: false,
//       image: null
//     }
//   ];

//   // Separate featured and other projects
//   const featuredProjects = projectsData.filter(project => project.featured);
//   const otherProjects = projectsData.filter(project => !project.featured);

//   return (
//     <section id="projects" className="py-20 bg-white">
//       <div className="container mx-auto px-4 max-w-7xl">
//         {/* Section Heading */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Featured Projects
//           </h2>
//           <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             Real-world applications I've built from concept to deployment. 
//             These projects showcase my full-stack development skills and problem-solving abilities.
//           </p>
//         </div>

//         {/* Featured Projects - Larger Cards */}
//         <div className="mb-16">
//           <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
//             <span className="text-3xl mr-3">⭐</span>
//             Flagship Projects
//           </h3>
//           <div className="grid md:grid-cols-2 gap-8">
//             {featuredProjects.map((project) => (
//               <ProjectCard key={project.id} project={project} />
//             ))}
//           </div>
//         </div>

//         {/* Other Projects */}
//         {otherProjects.length > 0 && (
//           <div>
//             <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
//               <span className="text-3xl mr-3">🚀</span>
//               Other Projects
//             </h3>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {otherProjects.map((project) => (
//                 <ProjectCard key={project.id} project={project} />
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Stats Section */}
//         <div className="mt-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
//           <div className="grid md:grid-cols-4 gap-6 text-center">
//             <div>
//               <div className="text-4xl font-bold text-primary mb-2">
//                 {projectsData.length}+
//               </div>
//               <div className="text-gray-600">Projects Built</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-primary mb-2">
//                 {projectsData.filter(p => p.status === 'Live').length}
//               </div>
//               <div className="text-gray-600">Live Applications</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-primary mb-2">25+</div>
//               <div className="text-gray-600">Technologies Used</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-primary mb-2">100%</div>
//               <div className="text-gray-600">Commitment</div>
//             </div>
//           </div>
//         </div>

//         {/* CTA Section */}
//         <div className="mt-12 text-center">
//           <p className="text-gray-600 mb-4">Interested in working together?</p>
//           <a
//             href="#contact"
//             className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 font-medium"
//           >
//             Let's Talk
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;




// this is the live 
import { motion } from 'framer-motion';
import ProjectCard from '../ui/ProjectCard';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: 'Gi1 Super Verse',
      description: 'An ambitious super app platform unifying 30+ essential services into one seamless experience. Everything for everyone in a single, socialized, professional app—from e-commerce to real estate, education to entertainment.',
      techStack: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS', 'REST API'],
      features: [
        'Unified platform for 30+ services',
        'AI-powered Genie assistant for voice/text commands',
        'Integrated payment and rewards system',
        'Real-time booking and shopping features',
        'Modular architecture for scalability'
      ],
      liveUrl: 'https://www.gi1superverse.com',
      githubUrl: '',
      status: 'Live',
      featured: true,
      image: null
    },
    {
      id: 2,
      title: 'Real-Time Chat Application',
      description: 'A modern, real-time chat application built with Socket.io enabling instant messaging, group chats, and online status tracking. Features include message notifications, typing indicators, and responsive design.',
      techStack: ['React.js', 'Node.js', 'Socket.io', 'MongoDB', 'Express.js', 'CSS3'],
      features: [
        'Real-time messaging with Socket.io',
        'Group chat functionality',
        'Online/offline user status',
        'Typing indicators and read receipts',
        'Responsive and mobile-friendly'
      ],
      liveUrl: 'https://chat.gi1superverse.com',
      githubUrl: '',
      status: 'Live',
      featured: true,
      image: null
    },
    {
      id: 3,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce solution with product management, shopping cart, secure checkout, and admin dashboard. Built with modern web technologies for optimal performance.',
      techStack: ['React.js', 'Node.js', 'MySQL', 'PHP', 'Tailwind CSS', 'REST API'],
      features: [
        'Product catalog with search and filters',
        'Shopping cart and checkout system',
        'Admin dashboard for inventory management',
        'Order tracking and management',
        'Responsive design for all devices'
      ],
      liveUrl: '',
      githubUrl: '',
      status: 'In Development',
      featured: false,
      image: null
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'A professional portfolio website with dynamic content management through Firebase, showcasing projects, skills, and experience with a premium, responsive design.',
      techStack: ['React.js', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
      features: [
        'Dynamic content from Firestore',
        'Contact form with Firebase integration',
        'Smooth animations and transitions',
        'Dark mode support',
        'SEO optimized'
      ],
      liveUrl: '',
      githubUrl: '',
      status: 'In Development',
      featured: false,
      image: null
    }
  ];

  const featuredProjects = projectsData.filter(project => project.featured);
  const otherProjects = projectsData.filter(project => !project.featured);

  return (
    // <section id="projects" className="py-20 bg-white">

      // {/* //dark mode support */}
      <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real-world applications I've built from concept to deployment. 
            These projects showcase my full-stack development skills and problem-solving abilities.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="mb-16">
          <motion.h3 
            className="text-2xl font-bold text-gray-800 mb-8 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-3xl mr-3">⭐</span>
            Flagship Projects
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div>
            <motion.h3 
              className="text-2xl font-bold text-gray-800 mb-8 flex items-center"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-3xl mr-3">🚀</span>
              Other Projects
            </motion.h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Stats Section */}
        <motion.div 
          className="mt-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { number: `${projectsData.length}+`, label: 'Projects Built' },
              { number: projectsData.filter(p => p.status === 'Live').length, label: 'Live Applications' },
              { number: '25+', label: 'Technologies Used' },
              { number: '100%', label: 'Commitment' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-gray-600 mb-4">Interested in working together?</p>
          <motion.a
            href="#contact"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Talk
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;



//if i want to do custom card here is the code
// import { motion } from 'framer-motion';
// import { useState } from 'react';
// import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

// const Projects = () => {
//   const [flippedCard, setFlippedCard] = useState(null);

//   const projects = [
//     {
//       id: 1,
//       title: 'Gi1 Super Verse',
//       shortDesc: 'Unified super app platform',
//       fullDesc: 'A comprehensive super app integrating 30+ essential services from e-commerce to real estate with AI-powered assistant, real-time booking, and payment integration.',
//       image: '/project1.jpg',
//       tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Socket.io', 'Firebase'],
//       github: 'https://github.com/yourusername/gi1-superverse',
//       live: 'https://www.gi1superverse.com',
//       features: ['30+ Services', 'AI Assistant', 'Real-time Booking', 'Payment Integration']
//     },
//     {
//       id: 2,
//       title: 'Real-Time Chat Application',
//       shortDesc: 'Modern messaging platform',
//       fullDesc: 'Full-featured chat application with instant messaging, group chats, online status indicators, typing indicators, and emoji support serving 500+ users.',
//       image: '/project2.jpg',
//       tech: ['React.js', 'Node.js', 'Socket.io', 'MongoDB', 'Express.js'],
//       github: 'https://github.com/yourusername/chat-app',
//       live: 'https://chat.gi1superverse.com',
//       features: ['Real-time Messaging', 'Group Chats', 'Online Status', '500+ Users']
//     },
//     {
//       id: 3,
//       title: 'Professional Portfolio',
//       shortDesc: 'Animated showcase website',
//       fullDesc: 'Modern portfolio with dark mode, smooth animations, Firebase integration, contact form, and interactive elements showcasing projects and skills.',
//       image: '/project3.jpg',
//       tech: ['React.js', 'Tailwind CSS', 'Firebase', 'Framer Motion'],
//       github: 'https://github.com/yourusername/portfolio',
//       live: 'https://my-portfolio-3ffea.web.app',
//       features: ['Dark Mode', 'Animations', 'Contact Form', 'Responsive']
//     },
//   ];

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2
//       }
//     }
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: { 
//       opacity: 1, 
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut"
//       }
//     }
//   };

//   return (
//     <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
//             Featured Projects
//           </h2>
//           <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-4"></div>
//           <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
//             Hover or tap to explore my latest work and achievements
//           </p>
//         </motion.div>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-100px" }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           {projects.map((project) => (
//             <motion.div
//               key={project.id}
//               variants={cardVariants}
//               className="relative h-[400px] perspective-1000"
//               onMouseEnter={() => setFlippedCard(project.id)}
//               onMouseLeave={() => setFlippedCard(null)}
//               whileHover={{ scale: 1.05 }}
//               transition={{ duration: 0.3 }}
//             >
//               <motion.div
//                 className="relative w-full h-full"
//                 animate={{ rotateY: flippedCard === project.id ? 180 : 0 }}
//                 transition={{ duration: 0.6, type: "spring" }}
//                 style={{ transformStyle: "preserve-3d" }}
//               >
//                 {/* Front Side */}
//                 <div
//                   className="absolute inset-0 w-full h-full rounded-xl overflow-hidden shadow-2xl"
//                   style={{ backfaceVisibility: "hidden" }}
//                 >
//                   <div className="relative h-full bg-gradient-to-br from-blue-500 to-purple-600 p-6 flex flex-col justify-between">
//                     <div>
//                       <h3 className="text-2xl font-bold text-white mb-2">
//                         {project.title}
//                       </h3>
//                       <p className="text-blue-100 text-sm mb-4">
//                         {project.shortDesc}
//                       </p>
//                       <div className="flex flex-wrap gap-2 mb-4">
//                         {project.tech.slice(0, 3).map((tech, idx) => (
//                           <span
//                             key={idx}
//                             className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full"
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                         {project.tech.length > 3 && (
//                           <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full">
//                             +{project.tech.length - 3} more
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                     <div className="text-white/80 text-sm font-medium">
//                       Hover to see details →
//                     </div>
//                   </div>
//                 </div>

//                 {/* Back Side */}
//                 <div
//                   className="absolute inset-0 w-full h-full rounded-xl overflow-hidden shadow-2xl bg-gray-800"
//                   style={{ 
//                     backfaceVisibility: "hidden",
//                     transform: "rotateY(180deg)"
//                   }}
//                 >
//                   <div className="h-full p-6 flex flex-col justify-between text-white">
//                     <div>
//                       <h3 className="text-xl font-bold mb-3">{project.title}</h3>
//                       <p className="text-gray-300 text-sm mb-4 leading-relaxed">
//                         {project.fullDesc}
//                       </p>
//                       <div className="mb-4">
//                         <h4 className="text-sm font-semibold mb-2 text-blue-400">Key Features:</h4>
//                         <div className="flex flex-wrap gap-2">
//                           {project.features.map((feature, idx) => (
//                             <span
//                               key={idx}
//                               className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded"
//                             >
//                               {feature}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                     <div className="flex gap-4">
//                       <a
//                         href={project.github}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors duration-300"
//                       >
//                         <FaGithub /> Code
//                       </a>
//                       <a
//                         href={project.live}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-300"
//                       >
//                         <FaExternalLinkAlt /> Live
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Projects;
