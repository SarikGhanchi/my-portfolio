//AGAR ISKO US CODE EDITOR MEIN KHOLNA HO TOH FILE KA EXTENSION .HTML RAKHNA.


// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Your Name - Resume</title>
//     <style>
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }

//         body {
//             font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//             line-height: 1.6;
//             color: #333;
//             background: white;
//             padding: 40px 20px;
//         }

//         .container {
//             max-width: 900px;
//             margin: 0 auto;
//             background: white;
//             padding: 40px;
//         }

//         /* Header */
//         .header {
//             border-bottom: 3px solid #3B82F6;
//             padding-bottom: 20px;
//             margin-bottom: 20px;
//         }

//         .name {
//             font-size: 32px;
//             font-weight: bold;
//             color: #1a1a1a;
//             margin-bottom: 5px;
//         }

//         .title {
//             font-size: 18px;
//             color: #3B82F6;
//             font-weight: 600;
//             margin-bottom: 10px;
//         }

//         .contact-info {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 20px;
//             font-size: 13px;
//             color: #666;
//         }

//         .contact-info span {
//             display: flex;
//             align-items: center;
//             gap: 5px;
//         }

//         /* Section */
//         .section {
//             margin-bottom: 25px;
//         }

//         .section-title {
//             font-size: 16px;
//             font-weight: 700;
//             color: #1a1a1a;
//             border-bottom: 2px solid #3B82F6;
//             padding-bottom: 8px;
//             margin-bottom: 15px;
//             display: flex;
//             align-items: center;
//             gap: 10px;
//         }

//         .emoji {
//             font-size: 18px;
//         }

//         /* Summary */
//         .summary {
//             color: #555;
//             font-size: 13px;
//             line-height: 1.8;
//             text-align: justify;
//         }

//         /* Experience */
//         .job {
//             margin-bottom: 18px;
//             padding-left: 15px;
//             border-left: 3px solid #3B82F6;
//         }

//         .job-title {
//             font-weight: 700;
//             font-size: 14px;
//             color: #1a1a1a;
//             margin-bottom: 3px;
//         }

//         .company {
//             color: #3B82F6;
//             font-weight: 600;
//             font-size: 13px;
//             margin-bottom: 3px;
//         }

//         .job-meta {
//             display: flex;
//             justify-content: space-between;
//             font-size: 12px;
//             color: #999;
//             margin-bottom: 8px;
//         }

//         .achievements {
//             list-style: none;
//             font-size: 13px;
//             color: #555;
//         }

//         .achievements li {
//             margin-bottom: 6px;
//             line-height: 1.6;
//             padding-left: 18px;
//             position: relative;
//         }

//         .achievements li:before {
//             content: "✓";
//             position: absolute;
//             left: 0;
//             color: #3B82F6;
//             font-weight: bold;
//         }

//         /* Education */
//         .education-item {
//             margin-bottom: 15px;
//             padding-left: 15px;
//             border-left: 3px solid #3B82F6;
//         }

//         .degree {
//             font-weight: 700;
//             font-size: 14px;
//             color: #1a1a1a;
//             margin-bottom: 3px;
//         }

//         .school {
//             color: #3B82F6;
//             font-weight: 600;
//             font-size: 13px;
//             margin-bottom: 3px;
//         }

//         .education-meta {
//             display: flex;
//             justify-content: space-between;
//             font-size: 12px;
//             color: #999;
//             margin-bottom: 5px;
//         }

//         .education-details {
//             font-size: 13px;
//             color: #666;
//         }

//         /* Skills */
//         .skills-category {
//             margin-bottom: 12px;
//         }

//         .skills-category-title {
//             font-weight: 700;
//             font-size: 13px;
//             color: #1a1a1a;
//             margin-bottom: 6px;
//         }

//         .skills-list {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 8px;
//         }

//         .skill-tag {
//             background: #E0E7FF;
//             color: #3B82F6;
//             padding: 4px 12px;
//             border-radius: 20px;
//             font-size: 12px;
//             font-weight: 500;
//         }

//         /* Projects */
//         .project {
//             margin-bottom: 16px;
//             padding-left: 15px;
//             border-left: 3px solid #3B82F6;
//         }

//         .project-name {
//             font-weight: 700;
//             font-size: 14px;
//             color: #1a1a1a;
//             margin-bottom: 3px;
//         }

//         .project-description {
//             font-size: 13px;
//             color: #666;
//             margin-bottom: 5px;
//         }

//         .project-tech {
//             font-size: 12px;
//             color: #999;
//             margin-bottom: 5px;
//         }

//         .project-highlights {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 6px;
//             font-size: 11px;
//         }

//         .highlight-tag {
//             background: #F0FDF4;
//             color: #15803d;
//             padding: 2px 8px;
//             border-radius: 12px;
//         }

//         /* Certifications */
//         .cert-list {
//             list-style: none;
//             font-size: 13px;
//             color: #666;
//         }

//         .cert-list li {
//             margin-bottom: 6px;
//             padding-left: 18px;
//             position: relative;
//         }

//         .cert-list li:before {
//             content: "✓";
//             position: absolute;
//             left: 0;
//             color: #3B82F6;
//             font-weight: bold;
//         }

//         /* Languages & Interests */
//         .two-column {
//             display: grid;
//             grid-template-columns: 1fr 1fr;
//             gap: 30px;
//         }

//         .interest-list {
//             list-style: none;
//             font-size: 13px;
//             color: #666;
//         }

//         .interest-list li {
//             margin-bottom: 6px;
//             padding-left: 15px;
//             position: relative;
//         }

//         .interest-list li:before {
//             content: "•";
//             position: absolute;
//             left: 0;
//             color: #3B82F6;
//             font-weight: bold;
//         }

//         /* Print styles */
//         @media print {
//             body {
//                 padding: 0;
//             }
//             .container {
//                 max-width: 100%;
//                 padding: 0;
//             }
//             .no-break {
//                 page-break-inside: avoid;
//             }
//         }

//         @page {
//             margin: 0.5in;
//         }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <!-- Header -->
//         <div class="header">
//             <div class="name">Your Full Name</div>
//             <div class="title">Full-Stack Developer | MERN Stack Specialist</div>
//             <div class="contact-info">
//                 <span>📧 your.email@example.com</span>
//                 <span>📱 +91 XXXXX XXXXX</span>
//                 <span>📍 Your City, India</span>
//                 <span>🌐 yourportfolio.com</span>
//                 <span>💼 linkedin.com/in/yourprofile</span>
//                 <span>💻 github.com/yourusername</span>
//             </div>
//         </div>

//         <!-- Professional Summary -->
//         <div class="section">
//             <div class="section-title">
//                 <span class="emoji">💼</span>
//                 Professional Summary
//             </div>
//             <div class="summary">
//                 Passionate Full-Stack Developer currently pursuing BCA (3rd year) with proven expertise in building production-ready web applications. Skilled in React.js, Node.js, and PHP with a demonstrated ability to transform ideas into scalable solutions. Currently developing Gi1 Super Verse, an ambitious super app unifying 30+ services. Strong problem-solver who bridges the gap between design and functionality, with a commitment to writing clean, maintainable code and delivering exceptional user experiences.
//             </div>
//         </div>

//         <!-- Professional Experience -->
//         <div class="section">
//             <div class="section-title">
//                 <span class="emoji">🚀</span>
//                 Professional Experience
//             </div>

//             <div class="job">
//                 <div class="job-title">Full-Stack Developer</div>
//                 <div class="company">Gi1 Super Verse (Startup)</div>
//                 <div class="job-meta">
//                     <span>Remote</span>
//                     <span>Jan 2024 - Present</span>
//                 </div>
//                 <ul class="achievements">
//                     <li>Architected and developed a unified super app platform connecting 30+ services using React.js frontend and Node.js backend with microservices architecture</li>
//                     <li>Implemented real-time features with Socket.io for live notifications, messaging, and collaborative features serving 1000+ daily active users</li>
//                     <li>Designed scalable MongoDB database schemas handling complex user interactions, transactions, and data relationships across multiple service domains</li>
//                     <li>Built responsive UI using Tailwind CSS achieving 95+ Google Lighthouse performance scores and 98% accessibility compliance</li>
//                     <li>Integrated Firebase Authentication, Firestore, and Analytics for secure user management and behavioral tracking across platform</li>
//                 </ul>
//             </div>

//             <div class="job">
//                 <div class="job-title">Backend Developer</div>
//                 <div class="company">Real-Time Chat Application Project</div>
//                 <div class="job-meta">
//                     <span>Personal Project</span>
//                     <span>Aug 2023 - Dec 2023</span>
//                 </div>
//                 <ul class="achievements">
//                     <li>Developed real-time chat application using Express.js, Socket.io, and MongoDB serving 500+ concurrent users with sub-100ms latency</li>
//                     <li>Implemented JWT authentication, message encryption, and rate limiting for enhanced security and abuse prevention</li>
//                     <li>Created 12+ RESTful APIs with comprehensive error handling and input validation achieving 99.9% uptime</li>
//                     <li>Built admin dashboard for user management, conversation analytics, and system monitoring</li>
//                     <li>Deployed on Firebase Hosting with automated CI/CD pipeline using GitHub Actions</li>
//                 </ul>
//             </div>

//             <div class="job">
//                 <div class="job-title">Freelance Full-Stack Developer</div>
//                 <div class="company">Multiple Clients</div>
//                 <div class="job-meta">
//                     <span>India</span>
//                     <span>Jun 2023 - Present</span>
//                 </div>
//                 <ul class="achievements">
//                     <li>Completed 5+ full-stack web projects for clients across e-commerce, SaaS, and service industries with 100% on-time delivery</li>
//                     <li>Designed and deployed responsive websites that increased average client conversion rates by 20%</li>
//                     <li>Provided technical support, maintenance, and feature enhancements for production applications</li>
//                     <li>Collaborated with designers, product managers, and stakeholders to translate business requirements into technical solutions</li>
//                 </ul>
//             </div>
//         </div>

//         <!-- Education -->
//         <div class="section">
//             <div class="section-title">
//                 <span class="emoji">🎓</span>
//                 Education
//             </div>
//             <div class="education-item">
//                 <div class="degree">Bachelor of Computer Applications (BCA)</div>
//                 <div class="school">Your University Name</div>
//                 <div class="education-meta">
//                     <span>Your City, India</span>
//                     <span>2022 - 2025</span>
//                 </div>
//                 <div class="education-details">
//                     Currently in 3rd year • CGPA: 7.8/10 • Focus: Full-Stack Web Development and System Architecture
//                 </div>
//             </div>
//         </div>

//         <!-- Technical Skills -->
//         <div class="section">
//             <div class="section-title">
//                 <span class="emoji">⚙️</span>
//                 Technical Skills
//             </div>

//             <div class="skills-category">
//                 <div class="skills-category-title">Frontend Technologies</div>
//                 <div class="skills-list">
//                     <span class="skill-tag">React.js</span>
//                     <span class="skill-tag">JavaScript (ES6+)</span>
//                     <span class="skill-tag">HTML5</span>
//                     <span class="skill-tag">CSS3</span>
//                     <span class="skill-tag">Tailwind CSS</span>
//                     <span class="skill-tag">Responsive Design</span>
//                     <span class="skill-tag">Framer Motion</span>
//                 </div>
//             </div>

//             <div class="skills-category">
//                 <div class="skills-category-title">Backend Technologies</div>
//                 <div class="skills-list">
//                     <span class="skill-tag">Node.js</span>
//                     <span class="skill-tag">Express.js</span>
//                     <span class="skill-tag">PHP</span>
//                     <span class="skill-tag">REST API</span>
//                     <span class="skill-tag">Socket.io</span>
//                     <span class="skill-tag">Real-time Communication</span>
//                 </div>
//             </div>

//             <div class="skills-category">
//                 <div class="skills-category-title">Databases & Tools</div>
//                 <div class="skills-list">
//                     <span class="skill-tag">MongoDB</span>
//                     <span class="skill-tag">MySQL</span>
//                     <span class="skill-tag">Firebase</span>
//                     <span class="skill-tag">Git/GitHub</span>
//                     <span class="skill-tag">Postman</span>
//                     <span class="skill-tag">VS Code</span>
//                     <span class="skill-tag">npm</span>
//                 </div>
//             </div>

//             <div class="skills-category">
//                 <div class="skills-category-title">Methodologies & Specializations</div>
//                 <div class="skills-list">
//                     <span class="skill-tag">Full-Stack Development</span>
//                     <span class="skill-tag">MERN Stack</span>
//                     <span class="skill-tag">Agile Development</span>
//                     <span class="skill-tag">UI/UX Implementation</span>
//                     <span class="skill-tag">Database Design</span>
//                     <span class="skill-tag">Scalable Architecture</span>
//                 </div>
//             </div>
//         </div>

//         <!-- Featured Projects -->
//         <div class="section">
//             <div class="section-title">
//                 <span class="emoji">💻</span>
//                 Featured Projects
//             </div>

//             <div class="project">
//                 <div class="project-name">Gi1 Super Verse</div>
//                 <div class="project-description">Unified super app platform integrating 30+ essential services from e-commerce to real estate with AI-powered assistant</div>
//                 <div class="project-tech"><strong>Tech Stack:</strong> React.js, Node.js, MongoDB, Express.js, Tailwind CSS, Firebase, Socket.io</div>
//                 <div class="project-highlights">
//                     <span class="highlight-tag">30+ Services</span>
//                     <span class="highlight-tag">AI Assistant</span>
//                     <span class="highlight-tag">Real-time Booking</span>
//                     <span class="highlight-tag">Payment Integration</span>
//                 </div>
//             </div>

//             <div class="project">
//                 <div class="project-name">Real-Time Chat Application</div>
//                 <div class="project-description">Modern chat application enabling instant messaging with group chats, online status, and typing indicators</div>
//                 <div class="project-tech"><strong>Tech Stack:</strong> React.js, Node.js, Socket.io, MongoDB, Express.js, CSS3</div>
//                 <div class="project-highlights">
//                     <span class="highlight-tag">Real-time Messaging</span>
//                     <span class="highlight-tag">Group Chats</span>
//                     <span class="highlight-tag">Online Status</span>
//                     <span class="highlight-tag">500+ Users</span>
//                 </div>
//             </div>

//             <div class="project">
//                 <div class="project-name">Professional Portfolio Website</div>
//                 <div class="project-description">Animated portfolio with dark mode, Firebase integration, and smooth scroll animations showcasing projects</div>
//                 <div class="project-tech"><strong>Tech Stack:</strong> React.js, Firebase, Tailwind CSS, Framer Motion</div>
//                 <div class="project-highlights">
//                     <span class="highlight-tag">Animations</span>
//                     <span class="highlight-tag">Dark Mode</span>
//                     <span class="highlight-tag">Contact Form</span>
//                     <span class="highlight-tag">Dynamic Content</span>
//                 </div>
//             </div>
//         </div>

//         <!-- Certifications & Courses -->
//         <div class="section">
//             <div class="section-title">
//                 <span class="emoji">🏆</span>
//                 Certifications & Professional Development
//             </div>
//             <ul class="cert-list">
//                 <li>Complete Web Development Bootcamp - Udemy (2023)</li>
//                 <li>React.js Advanced Concepts & Patterns - Coursera (2023)</li>
//                 <li>Node.js, Express & MongoDB: The Complete Bootcamp - Udemy (2023)</li>
//                 <li>Firebase Mastery: Build Real-Time Applications - FreeCodeCamp (2024)</li>
//                 <li>Full-Stack JavaScript Development - Multiple Online Platforms (2023-2024)</li>
//             </ul>
//         </div>

//         <!-- Languages & Interests -->
//         <div class="two-column">
//             <div class="section">
//                 <div class="section-title">
//                     <span class="emoji">🌍</span>
//                     Languages
//                 </div>
//                 <ul class="interest-list">
//                     <li>English - Fluent (Professional & Academic)</li>
//                     <li>Hindi - Native</li>
//                 </ul>
//             </div>

//             <div class="section">
//                 <div class="section-title">
//                     <span class="emoji">🎯</span>
//                     Interests & Expertise
//                 </div>
//                 <ul class="interest-list">
//                     <li>Full-Stack Web Development</li>
//                     <li>Startup Ecosystem & Building</li>
//                     <li>Open Source Contribution</li>
//                     <li>Technical Writing & Blogging</li>
//                     <li>UI/UX Design Principles</li>
//                 </ul>
//             </div>
//         </div>
//     </div>
// </body>
// </html>

//AGAR ISKO US CODE EDITOR MEIN KHOLNA HO TOH FILE KA EXTENSION .HTML RAKHNA.
