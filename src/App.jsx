// import Header from './components/sections/Header';
// import Hero from './components/sections/Hero';
// import About from './components/sections/About';
// import Skills from './components/sections/Skills';
// import Projects from './components/sections/Projects';
// import Contact from './components/sections/Contact';
// import Footer from './components/sections/Footer';

// function App() {
//   return (
//     <div className="min-h-screen">
//       <Header />
//       <Hero />
//       <About />
//       <Skills />
//       <Projects />
//       <Contact />
//       <Footer />
//     </div>
//   );
// }

// export default App;

// import { useState, useEffect } from 'react';
// import { AnimatePresence } from 'framer-motion';
// import Header from './components/sections/Header';
// import Hero from './components/sections/Hero';
// import About from './components/sections/About';
// import Skills from './components/sections/Skills';
// import Projects from './components/sections/Projects';
// import Contact from './components/sections/Contact';
// import Footer from './components/sections/Footer';
// import Loader from './components/ui/Loader';

// function App() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Simulate loading time
//     setTimeout(() => {
//       setLoading(false);
//     }, 2000);
//   }, []);

//   return (
//     <>
//       <AnimatePresence>
//         {loading && <Loader />}
//       </AnimatePresence>
      
//       {!loading && (
//         <div className="min-h-screen">
//           <Header />
//           <Hero />
//           <About />
//           <Skills />
//           <Projects />
//           <Contact />
//           <Footer />
//         </div>
//       )}
//     </>
//   );
// }

// export default App;



//bhai ye vali final hai
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/sections/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
// import Resume from './components/sections/Resume';
import Footer from './components/sections/Footer';
import Loader from './components/ui/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>
      
      {!loading && (
        <div className="min-h-screen">
          <Header />
          <Hero />
          <About />
          <Skills />
          <Projects />
          {/* <Resume /> */}
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;



// Final with effects and magnetic cursor jab ui ko inhnce karenge
// import { useState, useEffect } from 'react';
// import { AnimatePresence } from 'framer-motion';
// import Header from './components/sections/Header';
// import Hero from './components/sections/Hero';
// import About from './components/sections/About';
// import Skills from './components/sections/Skills';
// import Projects from './components/sections/Projects';
// import Contact from './components/sections/Contact';
// import Footer from './components/sections/Footer';
// import Loader from './components/ui/Loader';
// import MagneticCursor from './components/effects/MagneticCursor';
// import ParticleBackground from './components/effects/ParticleBackground';
// import FloatingElements from './components/effects/FloatingElements';

// function App() {
//   const [loading, setLoading] = useState(true);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     // Check if mobile device
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener('resize', checkMobile);

//     setTimeout(() => {
//       setLoading(false);
//     }, 2000);

//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   return (
//     <>
//       <AnimatePresence>
//         {loading && <Loader />}
//       </AnimatePresence>
      
//       {!loading && (
//         <div className="min-h-screen relative">
//           {/* Background Effects */}
//           <ParticleBackground />
//           <FloatingElements />
          
//           {/* Magnetic Cursor (Desktop only) */}
//           {!isMobile && <MagneticCursor />}
          
//           {/* Main Content */}
//           <div className="relative z-10">
//             <Header />
//             <Hero />
//             <About />
//             <Skills />
//             <Projects />
//             <Contact />
//             <Footer />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default App;
