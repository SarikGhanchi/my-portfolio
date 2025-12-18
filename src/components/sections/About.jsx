// const About = () => {
//   return (
//     <section id="about" className="py-20 bg-white">
//       <div className="container mx-auto px-4 max-w-6xl">
//         {/* Section Heading */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             About Me
//           </h2>
//           <div className="w-20 h-1 bg-primary mx-auto"></div>
//         </div>

//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Left Side - Image/Photo */}
//           <div className="flex justify-center">
//             <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
//               {/* Replace with your photo later */}
//               YN
//             </div>
//           </div>

//           {/* Right Side - Content */}
//           <div className="space-y-6">
//             <p className="text-lg text-gray-700 leading-relaxed">
//               Hi! I'm <span className="font-semibold text-primary">Your Name</span>, 
//               a passionate <span className="font-semibold">Full-Stack Developer</span> currently 
//               in my 3rd year of BCA. I specialize in building modern, scalable web applications 
//               using React, Node.js, and PHP.
//             </p>

//             <p className="text-lg text-gray-700 leading-relaxed">
//               What sets me apart? I don't just build practice projects—I create 
//               <span className="font-semibold"> real-world solutions</span>. I'm currently 
//               developing <span className="font-semibold text-primary">Gi1 Super Verse</span>, 
//               an ambitious super app platform that unifies 30+ essential services into one 
//               seamless experience.
//             </p>

//             <p className="text-lg text-gray-700 leading-relaxed">
//               I believe in <span className="font-semibold">learning by building</span>. 
//               Whether it's designing premium UIs with Tailwind CSS or architecting scalable 
//               backends with Node.js and MongoDB, I'm constantly pushing myself to create 
//               production-ready applications.
//             </p>

//             {/* Quick Stats */}
//             <div className="grid grid-cols-3 gap-4 pt-6">
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-primary">25+</div>
//                 <div className="text-sm text-gray-600">Skills</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-primary">5+</div>
//                 <div className="text-sm text-gray-600">Projects</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-primary">3rd</div>
//                 <div className="text-sm text-gray-600">Year BCA</div>
//               </div>
//             </div>

//             {/* CTA Button */}
//             <div className="pt-4">
//               <a
//                 href="/resume.pdf"
//                 download
//                 className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300"
//               >
//                 Download Resume
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Additional Info Cards */}
//         <div className="grid md:grid-cols-3 gap-6 mt-16">
//           <div className="p-6 bg-blue-50 rounded-xl">
//             <div className="text-3xl mb-3">🎯</div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">My Focus</h3>
//             <p className="text-gray-600">
//               Building scalable full-stack applications with modern technologies 
//               and best practices.
//             </p>
//           </div>

//           <div className="p-6 bg-purple-50 rounded-xl">
//             <div className="text-3xl mb-3">💡</div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">What Drives Me</h3>
//             <p className="text-gray-600">
//               Creating solutions that solve real problems and make a positive 
//               impact on users' lives.
//             </p>
//           </div>

//           <div className="p-6 bg-green-50 rounded-xl">
//             <div className="text-3xl mb-3">🚀</div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Currently</h3>
//             <p className="text-gray-600">
//               Working on Gi1 Super Verse startup and open to freelance 
//               opportunities & collaborations.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;


import { motion } from 'framer-motion';
import { fadeInUpScroll } from '../../utils/animations';
import portFolio from '../../assets/port-folio.png';

const About = () => {
  return (

    // <section id="about" className="py-20 bg-white">
    //Dark mode support
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image/Photo */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={portFolio}
                alt="Your Name - Professional Photo"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>


          {/* Right Side - Content */}
          <div className="space-y-6">
            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              {...fadeInUpScroll}
            >
              Hi! I'm <span className="font-semibold text-primary">M.Sarik Ghanchi</span>,
              a passionate <span className="font-semibold">Full-Stack Developer</span> currently
              in my 3rd year of BCA. I specialize in building modern, scalable web applications
              using React, Node.js, and PHP.
            </motion.p>

            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              {...fadeInUpScroll}
              transition={{ delay: 0.2 }}
            >
              What sets me apart? I don't just build practice projects—I create
              <span className="font-semibold"> real-world solutions</span>. I'm currently
              developing <span className="font-semibold text-primary">Gi1 Super Verse</span>,
              an ambitious super app platform that unifies 30+ essential services into one
              seamless experience.
            </motion.p>

            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              {...fadeInUpScroll}
              transition={{ delay: 0.3 }}
            >
              I believe in <span className="font-semibold">learning by building</span>.
              Whether it's designing premium UIs with Tailwind CSS or architecting scalable
              backends with Node.js and MongoDB, I'm constantly pushing myself to create
              production-ready applications.
            </motion.p>

            {/* Quick Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 pt-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {[
                { number: '25+', label: 'Skills' },
                { number: '5+', label: 'Projects' },
                { number: '3rd', label: 'Year BCA' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-3xl font-bold text-primary">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              className="pt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <motion.a
                href="/resume.pdf"
                download
                className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Additional Info Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { icon: '🎯', title: 'My Focus', text: 'Building scalable full-stack applications with modern technologies and best practices.' },
            { icon: '💡', title: 'What Drives Me', text: 'Creating solutions that solve real problems and make a positive impact on users\' lives.' },
            { icon: '🚀', title: 'Currently', text: 'Working on Gi1 Super Verse startup and open to freelance opportunities & collaborations.' }
          ].map((card, index) => (
            <motion.div
              key={index}
              className="p-6 bg-blue-50 rounded-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            >
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-gray-600">{card.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
