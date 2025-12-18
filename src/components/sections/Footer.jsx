const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: '💻',
      url: 'https://github.com/SarikGhanchi',
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://www.linkedin.com/in/mohammadsarik-ghanchi',
    },
    {
      name: 'WattApp',
      icon: '📱',
      url: 'https://wa.me/+919687006628',
    },
    {
      name: 'Instagram',
      icon: '📸',
      url: 'https://www.instagram.com/sarik_00_7',
    },
    {
      name: 'Email',
      icon: '📧',
      url: 'mailto:ghanchisarik@gmail.com',
    },
  ];

  const services = [
    'Web Development',
    'Full-Stack Development',
    'React.js Development',
    'Node.js Development',
    'E-commerce Solutions',
    'UI/UX Design',
  ];

  return (
    // <footer className="bg-gray-900 text-gray-300">

    // {/* Dark mode support */}
    <footer className="bg-gray-900 dark:bg-black text-gray-300 transition-colors duration-300">


      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About Column */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">
              M.Sarik Ghanchi
            </h3>
            <p className="text-gray-400 mb-4">
              Full-Stack Developer passionate about building scalable web applications
              and real-world solutions.
            </p>
            <div className="flex items-center text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-sm">Available for work</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-gray-400 text-sm">
                  • {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Get In Touch</h4>
            <div className="space-y-3 mb-4">
              <div className="flex items-start">
                <span className="text-primary mr-2">📧</span>
                <a
                  href="mailto:ghanchisarik@gmail.com"
                  className="text-gray-400 hover:text-primary transition-colors duration-300 text-sm"
                >
                  ghanchisarik@gmail.com
                </a>
              </div>
              <div className="flex items-start">
                <span className="text-primary mr-2">📱</span>
                <a
                  href="tel:+919687006628"
                  className="text-gray-400 hover:text-primary transition-colors duration-300 text-sm"
                >
                  +91 96870 06628
                </a>
              </div>
              <div className="flex items-start">
                <span className="text-primary mr-2">📍</span>
                <span className="text-gray-400 text-sm">
                  Surat, India
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-lg text-xl hover:bg-primary hover:scale-110 transition-all duration-300"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} <span className="text-white font-semibold">M.Sarik Ghanchi</span>.
              All rights reserved.
            </p>

            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>

          {/* Made with love */}
          <div className="text-center mt-4">
            <p className="text-gray-500 text-xs flex items-center justify-center gap-1">
              <span>Designed & Developed with</span>
              <span className="text-red-500 animate-pulse">❤️</span>
              <span>and</span>
              <span className="text-amber-600">☕</span>
              <span>by</span>
              <span className="text-primary font-semibold">M.Sarik Ghanchi</span>
            </p>

          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 hover:scale-110 flex items-center justify-center z-50"
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;
