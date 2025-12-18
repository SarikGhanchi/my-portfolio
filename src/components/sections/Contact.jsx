// import ContactForm from '../ui/ContactForm';

// const Contact = () => {
//   const contactInfo = [
//     {
//       icon: '📧',
//       title: 'Email',
//       value: 'your.email@example.com',
//       link: 'mailto:your.email@example.com'
//     },
//     {
//       icon: '📱',
//       title: 'Phone',
//       value: '+91 XXXXX XXXXX',
//       link: 'tel:+91XXXXXXXXXX'
//     },
//     {
//       icon: '📍',
//       title: 'Location',
//       value: 'Your City, India',
//       link: null
//     },
//     {
//       icon: '💼',
//       title: 'LinkedIn',
//       value: 'Connect with me',
//       link: 'https://linkedin.com/in/yourprofile'
//     }
//   ];

//   const socialLinks = [
//     {
//       name: 'GitHub',
//       icon: '💻',
//       url: 'https://github.com/yourusername',
//       color: 'hover:bg-gray-800'
//     },
//     {
//       name: 'LinkedIn',
//       icon: '💼',
//       url: 'https://linkedin.com/in/yourprofile',
//       color: 'hover:bg-blue-600'
//     },
//     {
//       name: 'Twitter',
//       icon: '🐦',
//       url: 'https://twitter.com/yourusername',
//       color: 'hover:bg-blue-400'
//     },
//     {
//       name: 'Instagram',
//       icon: '📸',
//       url: 'https://instagram.com/yourusername',
//       color: 'hover:bg-pink-500'
//     }
//   ];

//   return (
//     <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
//       <div className="container mx-auto px-4 max-w-6xl">
//         {/* Section Heading */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Get In Touch
//           </h2>
//           <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             Have a project in mind or want to collaborate? I'm always open to discussing 
//             new opportunities and creative ideas.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-2 gap-12">
//           {/* Left Side - Contact Info */}
//           <div className="space-y-8">
//             <div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-6">
//                 Let's Connect
//               </h3>
//               <p className="text-gray-600 mb-8">
//                 I'm currently available for freelance work and full-time opportunities. 
//                 If you have a project that you want to get started or think you need 
//                 my help with something, then get in touch.
//               </p>
//             </div>

//             {/* Contact Info Cards */}
//             <div className="grid sm:grid-cols-2 gap-4">
//               {contactInfo.map((info, index) => (
//                 <div
//                   key={index}
//                   className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
//                 >
//                   <div className="text-4xl mb-3">{info.icon}</div>
//                   <h4 className="font-semibold text-gray-900 mb-1">{info.title}</h4>
//                   {info.link ? (
//                     <a
//                       href={info.link}
//                       className="text-primary hover:underline text-sm"
//                       target={info.link.startsWith('http') ? '_blank' : '_self'}
//                       rel="noopener noreferrer"
//                     >
//                       {info.value}
//                     </a>
//                   ) : (
//                     <p className="text-gray-600 text-sm">{info.value}</p>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {/* Social Links */}
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4">Follow Me</h4>
//               <div className="flex gap-4">
//                 {socialLinks.map((social, index) => (
//                   <a
//                     key={index}
//                     href={social.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className={`w-12 h-12 flex items-center justify-center bg-white rounded-lg shadow-md text-2xl transition-all duration-300 ${social.color} hover:text-white hover:scale-110`}
//                     title={social.name}
//                   >
//                     {social.icon}
//                   </a>
//                 ))}
//               </div>
//             </div>

//             {/* Availability Badge */}
//             <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
//               <div className="flex items-center">
//                 <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
//                 <div>
//                   <p className="font-semibold text-gray-900">Available for Work</p>
//                   <p className="text-sm text-gray-600">Open to freelance & full-time opportunities</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Contact Form */}
//           <div className="bg-white rounded-2xl shadow-xl p-8">
//             <h3 className="text-2xl font-bold text-gray-900 mb-6">
//               Send Me a Message
//             </h3>
//             <ContactForm />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import { motion } from 'framer-motion';
import ContactForm from '../ui/ContactForm';

const Contact = () => {
  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'ghanchisarik@gmail.com',
      link: 'mailto:ghanchisarik@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+91 96870 06628',
      link: 'tel:+919687006628'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Surat, India',
      link: null
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'Connect with me',
      link: 'https://www.linkedin.com/in/mohammadsarik-ghanchi'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: '💻',
      url: 'https://github.com/SarikGhanchi',
      color: 'hover:bg-gray-800'
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://www.linkedin.com/in/mohammadsarik-ghanchi',
      color: 'hover:bg-blue-600'
    },
    {
      name: 'WattApp',
      icon: '📱',
      url: 'https://wa.me/+919687006628',
      color: 'hover:bg-blue-400'
    },
    {
      name: 'Instagram',
      icon: '📸',
      url: 'https://www.instagram.com/sarik_00_7',
      color: 'hover:bg-pink-500'
    }
  ];

  return (
    // <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">

      // {/* Dark mode support */}
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">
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
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'm always open to discussing 
            new opportunities and creative ideas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Info */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Let's Connect
              </h3>
              <p className="text-gray-600 mb-8">
                I'm currently available for freelance work and full-time opportunities. 
                If you have a project that you want to get started or think you need 
                my help with something, then get in touch.
              </p>
            </motion.div>

            {/* Contact Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <motion.div 
                    className="text-4xl mb-3"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {info.icon}
                  </motion.div>
                  <h4 className="font-semibold text-gray-900 mb-1">{info.title}</h4>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-primary hover:underline text-sm"
                      target={info.link.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-600 text-sm">{info.value}</p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="font-semibold text-gray-900 mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 flex items-center justify-center bg-white rounded-lg shadow-md text-2xl transition-all duration-300 ${social.color} hover:text-white`}
                    title={social.name}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability Badge */}
            <motion.div 
              className="bg-green-50 border-2 border-green-200 rounded-xl p-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center">
                <motion.div 
                  className="w-3 h-3 bg-green-500 rounded-full mr-3"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.7, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <div>
                  <p className="font-semibold text-gray-900">Available for Work</p>
                  <p className="text-sm text-gray-600">Open to freelance & full-time opportunities</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Contact Form */}
          <motion.div 
            className="bg-white rounded-2xl shadow-xl p-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send Me a Message
            </h3>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
