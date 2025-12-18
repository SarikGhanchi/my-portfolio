// const Skills = () => {
//   // Your skills data organized by category
//   const skillsData = {
//     frontend: [
//       { name: 'React.js', level: 90, icon: '⚛️' },
//       { name: 'JavaScript', level: 85, icon: '🟨' },
//       { name: 'HTML5', level: 95, icon: '🌐' },
//       { name: 'CSS3', level: 90, icon: '🎨' },
//       { name: 'Tailwind CSS', level: 90, icon: '💨' },
//       { name: 'Responsive Design', level: 85, icon: '📱' },
//     ],
//     backend: [
//       { name: 'Node.js', level: 85, icon: '🟩' },
//       { name: 'PHP', level: 80, icon: '🐘' },
//       { name: 'REST API', level: 85, icon: '🔌' },
//       { name: 'Express.js', level: 80, icon: '⚡' },
//     ],
//     database: [
//       { name: 'MongoDB', level: 85, icon: '🍃' },
//       { name: 'MySQL', level: 80, icon: '🐬' },
//       { name: 'Firebase', level: 75, icon: '🔥' },
//       { name: 'Database Design', level: 80, icon: '💾' },
//     ],
//     tools: [
//       { name: 'Git', level: 85, icon: '📂' },
//       { name: 'VS Code', level: 90, icon: '💻' },
//       { name: 'npm', level: 85, icon: '📦' },
//       { name: 'Postman', level: 80, icon: '📮' },
//     ],
//   };

//   return (
//     <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
//       <div className="container mx-auto px-4 max-w-6xl">
//         {/* Section Heading */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Skills & Technologies
//           </h2>
//           <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
//           <p className="text-gray-600 text-lg">
//             Technologies I work with to bring ideas to life
//           </p>
//         </div>

//         {/* Frontend Skills */}
//         <div className="mb-12">
//           <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//             <span className="text-3xl mr-3">🎨</span>
//             Frontend Development
//           </h3>
//           <div className="grid md:grid-cols-2 gap-6">
//             {skillsData.frontend.map((skill, index) => (
//               <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
//                 <div className="flex items-center justify-between mb-3">
//                   <div className="flex items-center">
//                     <span className="text-2xl mr-3">{skill.icon}</span>
//                     <span className="font-semibold text-gray-800">{skill.name}</span>
//                   </div>
//                   <span className="text-primary font-semibold">{skill.level}%</span>
//                 </div>
//                 {/* Progress Bar */}
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div
//                     className="bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000"
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Backend Skills */}
//         <div className="mb-12">
//           <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//             <span className="text-3xl mr-3">⚙️</span>
//             Backend Development
//           </h3>
//           <div className="grid md:grid-cols-2 gap-6">
//             {skillsData.backend.map((skill, index) => (
//               <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
//                 <div className="flex items-center justify-between mb-3">
//                   <div className="flex items-center">
//                     <span className="text-2xl mr-3">{skill.icon}</span>
//                     <span className="font-semibold text-gray-800">{skill.name}</span>
//                   </div>
//                   <span className="text-primary font-semibold">{skill.level}%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div
//                     className="bg-gradient-to-r from-green-500 to-blue-500 h-2.5 rounded-full transition-all duration-1000"
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Database Skills */}
//         <div className="mb-12">
//           <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//             <span className="text-3xl mr-3">💾</span>
//             Database & Storage
//           </h3>
//           <div className="grid md:grid-cols-2 gap-6">
//             {skillsData.database.map((skill, index) => (
//               <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
//                 <div className="flex items-center justify-between mb-3">
//                   <div className="flex items-center">
//                     <span className="text-2xl mr-3">{skill.icon}</span>
//                     <span className="font-semibold text-gray-800">{skill.name}</span>
//                   </div>
//                   <span className="text-primary font-semibold">{skill.level}%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div
//                     className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-1000"
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Tools & Others */}
//         <div>
//           <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//             <span className="text-3xl mr-3">🛠️</span>
//             Tools & Technologies
//           </h3>
//           <div className="grid md:grid-cols-2 gap-6">
//             {skillsData.tools.map((skill, index) => (
//               <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
//                 <div className="flex items-center justify-between mb-3">
//                   <div className="flex items-center">
//                     <span className="text-2xl mr-3">{skill.icon}</span>
//                     <span className="font-semibold text-gray-800">{skill.name}</span>
//                   </div>
//                   <span className="text-primary font-semibold">{skill.level}%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div
//                     className="bg-gradient-to-r from-orange-500 to-red-500 h-2.5 rounded-full transition-all duration-1000"
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Tech Stack Summary */}
//         <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
//           <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
//             Complete Tech Stack
//           </h3>
//           <div className="flex flex-wrap justify-center gap-3">
//             {['React.js', 'Node.js', 'PHP', 'MySQL', 'MongoDB', 'JavaScript', 
//               'HTML5', 'CSS3', 'Tailwind CSS', 'REST API', 'Git', 'Firebase',
//               'Express.js', 'Responsive Design', 'Full-Stack', 'MERN Stack',
//               'E-commerce', 'Real-Time Apps', 'Database Design', 'UI/UX Design'].map((tech, index) => (
//               <span
//                 key={index}
//                 className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 rounded-full text-sm font-medium border border-blue-200 hover:border-primary transition-colors duration-300"
//               >
//                 {tech}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

import { motion } from 'framer-motion';
import { useState } from 'react';

const Skills = () => {
  const skillsData = {
    frontend: [
      { name: 'React.js', level: 90, icon: '⚛️' },
      { name: 'JavaScript', level: 85, icon: '🟨' },
      { name: 'HTML5', level: 95, icon: '🌐' },
      { name: 'CSS3', level: 90, icon: '🎨' },
      { name: 'Tailwind CSS', level: 90, icon: '💨' },
      { name: 'Responsive Design', level: 85, icon: '📱' },
    ],
    backend: [
      { name: 'Node.js', level: 85, icon: '🟩' },
      { name: 'PHP', level: 80, icon: '🐘' },
      { name: 'REST API', level: 85, icon: '🔌' },
      { name: 'Express.js', level: 80, icon: '⚡' },
    ],
    database: [
      { name: 'MongoDB', level: 85, icon: '🍃' },
      { name: 'MySQL', level: 80, icon: '🐬' },
      { name: 'Firebase', level: 75, icon: '🔥' },
      { name: 'Database Design', level: 80, icon: '💾' },
    ],
    tools: [
      { name: 'Git', level: 85, icon: '📂' },
      { name: 'VS Code', level: 90, icon: '💻' },
      { name: 'npm', level: 85, icon: '📦' },
      { name: 'Postman', level: 80, icon: '📮' },
    ],
  };

  const SkillCard = ({ skill, index, gradient }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <motion.div
        className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -5 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <motion.span 
              className="text-2xl mr-3"
              animate={{ scale: isHovered ? 1.2 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {skill.icon}
            </motion.span>
            <span className="font-semibold text-gray-800">{skill.name}</span>
          </div>
          <span className="text-primary font-semibold">{skill.level}%</span>
        </div>
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <motion.div
            className={`${gradient} h-2.5 rounded-full`}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.05, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    );
  };

  return (
    // <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      // {/* Dark mode support */}
      <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Frontend Skills */}
        <div className="mb-12">
          <motion.h3 
            className="text-2xl font-bold text-gray-800 mb-6 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-3xl mr-3">🎨</span>
            Frontend Development
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {skillsData.frontend.map((skill, index) => (
              <SkillCard 
                key={index} 
                skill={skill} 
                index={index}
                gradient="bg-gradient-to-r from-blue-500 to-purple-500"
              />
            ))}
          </div>
        </div>

        {/* Backend Skills */}
        <div className="mb-12">
          <motion.h3 
            className="text-2xl font-bold text-gray-800 mb-6 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-3xl mr-3">⚙️</span>
            Backend Development
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {skillsData.backend.map((skill, index) => (
              <SkillCard 
                key={index} 
                skill={skill} 
                index={index}
                gradient="bg-gradient-to-r from-green-500 to-blue-500"
              />
            ))}
          </div>
        </div>

        {/* Database Skills */}
        <div className="mb-12">
          <motion.h3 
            className="text-2xl font-bold text-gray-800 mb-6 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-3xl mr-3">💾</span>
            Database & Storage
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {skillsData.database.map((skill, index) => (
              <SkillCard 
                key={index} 
                skill={skill} 
                index={index}
                gradient="bg-gradient-to-r from-purple-500 to-pink-500"
              />
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <motion.h3 
            className="text-2xl font-bold text-gray-800 mb-6 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-3xl mr-3">🛠️</span>
            Tools & Technologies
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {skillsData.tools.map((skill, index) => (
              <SkillCard 
                key={index} 
                skill={skill} 
                index={index}
                gradient="bg-gradient-to-r from-orange-500 to-red-500"
              />
            ))}
          </div>
        </div>

        {/* Tech Stack Summary */}
        <motion.div 
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Complete Tech Stack
          </h3>
          <motion.div 
            className="flex flex-wrap justify-center gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.05
                }
              }
            }}
          >
            {['React.js', 'Node.js', 'PHP', 'MySQL', 'MongoDB', 'JavaScript', 
              'HTML5', 'CSS3', 'Tailwind CSS', 'REST API', 'Git', 'Firebase',
              'Express.js', 'Responsive Design', 'Full-Stack', 'MERN Stack',
              'E-commerce', 'Real-Time Apps', 'Database Design', 'UI/UX Design'].map((tech, index) => (
              <motion.span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 rounded-full text-sm font-medium border border-blue-200 hover:border-primary transition-colors duration-300 cursor-default"
                variants={{
                  hidden: { opacity: 0, scale: 0 },
                  visible: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
