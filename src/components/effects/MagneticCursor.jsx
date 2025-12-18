//when i want to create a magnetic cursor effect that reacts to hovering over links and buttons in a React application using framer-motion for animations, how can i implement this?

// import { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';

// const MagneticCursor = () => {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [cursorVariant, setCursorVariant] = useState('default');

//   useEffect(() => {
//     const mouseMove = (e) => {
//       setMousePosition({
//         x: e.clientX,
//         y: e.clientY
//       });
//     };

//     const handleMouseOver = (e) => {
//       if (
//         e.target.tagName === 'A' ||
//         e.target.tagName === 'BUTTON' ||
//         e.target.closest('a') ||
//         e.target.closest('button')
//       ) {
//         setCursorVariant('hover');
//       } else {
//         setCursorVariant('default');
//       }
//     };

//     window.addEventListener('mousemove', mouseMove);
//     window.addEventListener('mouseover', handleMouseOver);

//     return () => {
//       window.removeEventListener('mousemove', mouseMove);
//       window.removeEventListener('mouseover', handleMouseOver);
//     };
//   }, []);

//   const variants = {
//     default: {
//       x: mousePosition.x - 16,
//       y: mousePosition.y - 16,
//       scale: 1
//     },
//     hover: {
//       x: mousePosition.x - 24,
//       y: mousePosition.y - 24,
//       scale: 1.5
//     }
//   };

//   return (
//     <>
//       <motion.div
//         className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-difference"
//         variants={variants}
//         animate={cursorVariant}
//         transition={{
//           type: "spring",
//           stiffness: 500,
//           damping: 28
//         }}
//         style={{
//           backgroundColor: 'white'
//         }}
//       />
//       <motion.div
//         className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] bg-blue-500"
//         animate={{
//           x: mousePosition.x - 4,
//           y: mousePosition.y - 4
//         }}
//         transition={{
//           type: "spring",
//           stiffness: 1000,
//           damping: 50
//         }}
//       />
//     </>
//   );
// };

// export default MagneticCursor;
