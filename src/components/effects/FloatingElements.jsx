//when ready to use, uncomment the code below

// import { motion } from 'framer-motion';

// const FloatingElements = () => {
//   const shapes = [
//     { size: 60, color: 'bg-blue-500/10', delay: 0, duration: 20 },
//     { size: 80, color: 'bg-purple-500/10', delay: 2, duration: 25 },
//     { size: 40, color: 'bg-pink-500/10', delay: 4, duration: 18 },
//     { size: 70, color: 'bg-indigo-500/10', delay: 1, duration: 22 },
//     { size: 50, color: 'bg-cyan-500/10', delay: 3, duration: 24 },
//   ];

//   return (
//     <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
//       {shapes.map((shape, index) => (
//         <motion.div
//           key={index}
//           className={`absolute ${shape.color} rounded-full blur-xl`}
//           style={{
//             width: shape.size,
//             height: shape.size,
//             left: `${(index + 1) * 15}%`,
//             top: `${(index + 1) * 12}%`,
//           }}
//           animate={{
//             y: [0, -100, 0],
//             x: [0, 50, 0],
//             scale: [1, 1.2, 1],
//             rotate: [0, 180, 360],
//           }}
//           transition={{
//             duration: shape.duration,
//             delay: shape.delay,
//             repeat: Infinity,
//             ease: "easeInOut"
//           }}
//         />
//       ))}
//     </div>
//   );
// };

// export default FloatingElements;
