// const ProjectCard = ({ project }) => {
//   return (
//     <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
//       {/* Project Image */}
//       <div className="relative h-64 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden">
//         {project.image ? (
//           <img 
//             src={project.image} 
//             alt={project.title}
//             className="w-full h-full object-cover"
//           />
//         ) : (
//           <div className="w-full h-full flex items-center justify-center text-white text-6xl font-bold">
//             {project.title.charAt(0)}
//           </div>
//         )}
        
//         {/* Featured Badge */}
//         {project.featured && (
//           <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
//             ⭐ Featured
//           </div>
//         )}

//         {/* Status Badge */}
//         <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold ${
//           project.status === 'Live' ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
//         }`}>
//           {project.status}
//         </div>
//       </div>

//       {/* Project Content */}
//       <div className="p-6">
//         {/* Title */}
//         <h3 className="text-2xl font-bold text-gray-900 mb-3">
//           {project.title}
//         </h3>

//         {/* Description */}
//         <p className="text-gray-600 mb-4 line-clamp-3">
//           {project.description}
//         </p>

//         {/* Tech Stack */}
//         <div className="mb-4">
//           <div className="flex flex-wrap gap-2">
//             {project.techStack.map((tech, index) => (
//               <span
//                 key={index}
//                 className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium border border-blue-200"
//               >
//                 {tech}
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Key Features */}
//         {project.features && (
//           <div className="mb-4">
//             <p className="text-sm font-semibold text-gray-700 mb-2">Key Features:</p>
//             <ul className="text-sm text-gray-600 space-y-1">
//               {project.features.slice(0, 3).map((feature, index) => (
//                 <li key={index} className="flex items-start">
//                   <span className="text-primary mr-2">✓</span>
//                   {feature}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Buttons */}
//         <div className="flex gap-3 mt-6">
//           {project.liveUrl && (
//             <a
//               href={project.liveUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 text-center font-medium"
//             >
//               🌐 Live Demo
//             </a>
//           )}
//           {project.githubUrl && (
//             <a
//               href={project.githubUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary hover:text-primary transition-colors duration-300 text-center font-medium"
//             >
//               💻 GitHub
//             </a>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;


import { motion } from 'framer-motion';
import { useState } from 'react';

const ProjectCard = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
      whileHover={{ y: -10 }}
      layout
    >
      {/* Project Image */}
      <motion.div 
        className="relative h-64 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-6xl font-bold">
            {project.title.charAt(0)}
          </div>
        )}
        
        {/* Featured Badge */}
        {project.featured && (
          <motion.div 
            className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            ⭐ Featured
          </motion.div>
        )}

        {/* Status Badge */}
        <motion.div 
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold ${
            project.status === 'Live' ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
          }`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          {project.status}
        </motion.div>
      </motion.div>

      {/* Project Content */}
      <div className="p-6">
        {/* Title */}
        <motion.h3 
          className="text-2xl font-bold text-gray-900 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {project.title}
        </motion.h3>

        {/* Description */}
        <motion.p 
          className="text-gray-600 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {isExpanded ? project.description : `${project.description.slice(0, 120)}...`}
          {project.description.length > 120 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-primary hover:underline ml-1 font-medium"
            >
              {isExpanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </motion.p>

        {/* Tech Stack */}
        <div className="mb-4">
          <motion.div 
            className="flex flex-wrap gap-2"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.05
                }
              }
            }}
          >
            {project.techStack.map((tech, index) => (
              <motion.span
                key={index}
                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium border border-blue-200"
                variants={{
                  hidden: { opacity: 0, scale: 0 },
                  visible: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Key Features */}
        {project.features && (
          <motion.div 
            className="mb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm font-semibold text-gray-700 mb-2">Key Features:</p>
            <ul className="text-sm text-gray-600 space-y-1">
              {project.features.slice(0, 3).map((feature, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <span className="text-primary mr-2">✓</span>
                  {feature}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Buttons */}
        <motion.div 
          className="flex gap-3 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 text-center font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🌐 Live Demo
            </motion.a>
          )}
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary hover:text-primary transition-colors duration-300 text-center font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              💻 GitHub
            </motion.a>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
