// // const Hero = () => {
// //   return (
// //     <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 pt-16">
// //       <div className="container mx-auto px-4 text-center">
// //         <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
// //           Hi, I'm <span className="text-primary">Your Name</span>
// //         </h1>
// //         <p className="text-xl md:text-2xl text-gray-600 mb-8">
// //           Full-Stack Developer | BCA 3rd Year | Building Real-World Startups
// //         </p>
// //         <div className="flex flex-wrap gap-4 justify-center">
// //           <a
// //             href="#projects"
// //             className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300"
// //           >
// //             View My Work
// //           </a>
// //           <a
// //             href="#contact"
// //             className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors duration-300"
// //           >
// //             Contact Me
// //           </a>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Hero;

// import { motion } from 'framer-motion';

// const Hero = () => {
//   return (
//     <section 
//       id="home" 
//       className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 pt-16 overflow-hidden"
//     >
//       <div className="container mx-auto px-4 text-center">
//         {/* Animated Heading */}
//         <motion.h1 
//           className="text-5xl md:text-7xl font-bold text-gray-900 mb-4"
//           initial={{ opacity: 0, y: -50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           Hi, I'm <span className="text-primary">Your Name</span>
//         </motion.h1>

//         {/* Animated Subheading */}
//         <motion.p 
//           className="text-xl md:text-2xl text-gray-600 mb-8"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.8, delay: 0.3 }}
//         >
//           Full-Stack Developer | BCA 3rd Year | Building Real-World Startups
//         </motion.p>

//         {/* Animated Buttons */}
//         <motion.div 
//           className="flex flex-wrap gap-4 justify-center"
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.6 }}
//         >
//           <motion.a
//             href="#projects"
//             className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             View My Work
//           </motion.a>
//           <motion.a
//             href="#contact"
//             className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors duration-300"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Contact Me
//           </motion.a>
//         </motion.div>

//         {/* Floating Animation Dots */}
//         <div className="absolute inset-0 pointer-events-none overflow-hidden">
//           <motion.div
//             className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-50"
//             animate={{
//               y: [0, 30, 0],
//               x: [0, 20, 0],
//             }}
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut"
//             }}
//           />
//           <motion.div
//             className="absolute top-40 right-20 w-16 h-16 bg-purple-200 rounded-full opacity-50"
//             animate={{
//               y: [0, -30, 0],
//               x: [0, -20, 0],
//             }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut"
//             }}
//           />
//           <motion.div
//             className="absolute bottom-40 left-1/4 w-12 h-12 bg-pink-200 rounded-full opacity-50"
//             animate={{
//               y: [0, 20, 0],
//               scale: [1, 1.2, 1],
//             }}
//             transition={{
//               duration: 3,
//               repeat: Infinity,
//               ease: "easeInOut"
//             }}
//           />
//         </div>

//         {/* Scroll Down Indicator */}
//         <motion.div
//           className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.5 }}
//         >
//           <motion.div
//             animate={{ y: [0, 10, 0] }}
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               ease: "easeInOut"
//             }}
//             className="flex flex-col items-center text-gray-500"
//           >
//             <span className="text-sm mb-2">Scroll Down</span>
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M19 14l-7 7m0 0l-7-7m7 7V3"
//               />
//             </svg>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Hero;



//bhai ye vali line final hai
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 pt-16 overflow-hidden transition-colors duration-300"
    >
      <div className="container mx-auto px-4 text-center">
        {/* Animated Heading */}
        <motion.h1 
          className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hello, I'm <span className="text-primary dark:text-blue-400">M.Sarik Ghanchi</span>
        </motion.h1>

        {/* Animated Subheading */}
        <motion.p 
          className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Full-Stack Developer | BCA 3rd Year | Building Real-World Startups
        </motion.p>

        {/* Animated Buttons */}
        <motion.div 
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.a
            href="#projects"
            className="px-8 py-3 bg-primary dark:bg-blue-500 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            className="px-8 py-3 border-2 border-primary dark:border-blue-400 text-primary dark:text-blue-400 rounded-lg hover:bg-primary dark:hover:bg-blue-500 hover:text-white transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* Floating Animation Dots */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-20 h-20 bg-blue-200 dark:bg-blue-900/50 rounded-full opacity-50"
            animate={{
              y: [0, 30, 0],
              x: [0, 20, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-40 right-20 w-16 h-16 bg-purple-200 dark:bg-purple-900/50 rounded-full opacity-50"
            animate={{
              y: [0, -30, 0],
              x: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-40 left-1/4 w-12 h-12 bg-pink-200 dark:bg-pink-900/50 rounded-full opacity-50"
            animate={{
              y: [0, 20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="flex flex-col items-center text-gray-500 dark:text-gray-400"
          >
            <span className="text-sm mb-2">Scroll Down</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;




// when i want to use inhance code with parallax and all
// import { motion, useScroll, useTransform } from 'framer-motion';
// import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

// const Hero = () => {
//   const { scrollY } = useScroll();
//   const y1 = useTransform(scrollY, [0, 500], [0, 150]);
//   const y2 = useTransform(scrollY, [0, 500], [0, -150]);
//   const opacity = useTransform(scrollY, [0, 300], [1, 0]);
//   const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

//   return (
//     <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
//       {/* Parallax Background Shapes */}
//       <motion.div
//         style={{ y: y1 }}
//         className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"
//       />
//       <motion.div
//         style={{ y: y2 }}
//         className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
//       />

//       <motion.div
//         style={{ opacity, scale }}
//         className="container mx-auto px-4 z-10"
//       >
//         <div className="flex flex-col md:flex-row items-center justify-between gap-12">
//           {/* Text Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="flex-1 text-center md:text-left"
//           >
//             <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//               className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4"
//             >
//               Hi, I'm{' '}
//               <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
//                 Your Name
//               </span>
//             </motion.h1>

//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.5 }}
//               className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6"
//             >
//               Full-Stack Developer | MERN Stack Specialist
//             </motion.p>

//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.7 }}
//               className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl"
//             >
//               Building innovative web applications with React, Node.js, and modern technologies.
//               Currently developing Gi1 Super Verse - a unified super app platform.
//             </motion.p>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.9 }}
//               className="flex gap-4 justify-center md:justify-start mb-8"
//             >
//               <motion.a
//                 href="#projects"
//                 whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
//               >
//                 View Projects
//               </motion.a>
//               <motion.a
//                 href="#contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-3 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-full font-semibold hover:bg-blue-50 dark:hover:bg-gray-800 transition-all duration-300"
//               >
//                 Contact Me
//               </motion.a>
//             </motion.div>

//             {/* Social Links */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.6, delay: 1.1 }}
//               className="flex gap-4 justify-center md:justify-start"
//             >
//               {[
//                 { icon: FaGithub, url: 'https://github.com/yourusername' },
//                 { icon: FaLinkedin, url: 'https://linkedin.com/in/yourprofile' },
//                 { icon: FaTwitter, url: 'https://twitter.com/yourusername' }
//               ].map((social, idx) => (
//                 <motion.a
//                   key={idx}
//                   href={social.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.2, rotate: 5 }}
//                   whileTap={{ scale: 0.9 }}
//                   className="w-12 h-12 flex items-center justify-center bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
//                 >
//                   <social.icon size={20} />
//                 </motion.a>
//               ))}
//             </motion.div>
//           </motion.div>

//           {/* Animated Avatar/Image */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.5 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="flex-1 relative"
//           >
//             <motion.div
//               animate={{
//                 y: [0, -20, 0],
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: "easeInOut"
//               }}
//               className="relative w-64 h-64 md:w-96 md:h-96 mx-auto"
//             >
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-2xl opacity-50 animate-pulse"></div>
//               <div className="relative w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-8xl font-bold shadow-2xl">
//                 👨‍💻
//               </div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </motion.div>

//       {/* Scroll Indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1.5, duration: 1 }}
//         className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
//       >
//         <motion.div
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 1.5, repeat: Infinity }}
//           className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center"
//         >
//           <motion.div
//             animate={{ y: [0, 12, 0] }}
//             transition={{ duration: 1.5, repeat: Infinity }}
//             className="w-1.5 h-3 bg-gray-600 dark:bg-gray-400 rounded-full mt-2"
//           />
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// };

// export default Hero;
