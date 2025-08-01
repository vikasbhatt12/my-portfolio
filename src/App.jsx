import React, { useState } from 'react';


const MailIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const GithubIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

const MenuIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>
);

const XIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
);

const CodeIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);

const ServerIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="8" x="2" y="2" rx="2" ry="2"></rect><rect width="20" height="8" x="2" y="14" rx="2" ry="2"></rect><line x1="6" x2="6.01" y1="6" y2="6"></line><line x1="6" x2="6.01" y1="18" y2="18"></line></svg>
);

const DatabaseIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5V19A9 3 0 0 0 21 19V5"></path><path d="M3 12A9 3 0 0 0 21 12"></path></svg>
);

const BriefcaseIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
);

const GraduationCapIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
);

const AwardIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>
);

const ExternalLinkIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" x2="21" y1="14" y2="3"></line></svg>
);

const DownloadIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>
);


const App = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const user = {
        name: "Vikas Bhatt",
        title: "Full Stack Developer | MERN Stack",
        bio: "Passionate and skilled Full Stack Developer with experience in building robust and scalable web applications using the MERN stack. I thrive on solving complex problems and creating seamless user experiences. Currently pursuing a B.Tech in ECE at IIIT Guwahati.",
        contact: {
            email: "vikasbhatt12082003@gmail.com",
            linkedin: "https://linkedin.com/in/vikasbhatt02",
            github: "https://github.com/vikasbhatt12",
        },
        resumeUrl: "/Vikas_resume_IN.pdf"
    };

    const skills = [
        { name: "C++", icon: <CodeIcon className="w-8 h-8" /> },
        { name: "JavaScript", icon: <CodeIcon className="w-8 h-8" /> },
        { name: "Python", icon: <CodeIcon className="w-8 h-8" /> },
        { name: "HTML/CSS", icon: <CodeIcon className="w-8 h-8" /> },
        { name: "React.js", icon: <ServerIcon className="w-8 h-8" /> },
        { name: "Node.js", icon: <ServerIcon className="w-8 h-8" /> },
        { name: "Express.js", icon: <ServerIcon className="w-8 h-8" /> },
        { name: "MongoDB", icon: <DatabaseIcon className="w-8 h-8" /> },
        { name: "SQL", icon: <DatabaseIcon className="w-8 h-8" /> },
        { name: "Tailwind CSS", icon: <CodeIcon className="w-8 h-8" /> },
        { name: "Git & GitHub", icon: <CodeIcon className="w-8 h-8" /> },
    ];

    const projects = [
        {
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce website with user authentication, cart, order management, and an admin dashboard for managing products, users, and orders.",
            tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Redux", "Tailwind CSS"],
            github: "https://github.com/vikasbhatt12/mern-ecommerce-app",
            live: "https://mern-ecommerce-app-chi.vercel.app/",
        },
        {
            title: "MYJob Portal",
            description: "A comprehensive job portal for job seekers and employers, featuring secure JWT authentication, job listings, and an employer panel to manage applicants.",
            tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Redux", "Tailwind CSS"],
            github: "https://github.com/vikasbhatt12/mern-job-portal",
            live: "https://mern-job-portal-orcin.vercel.app/",
        },
        {
            title: "EliteChess",
            description: "A real-time multiplayer chess platform with features like matchmaking, draw offers, resignations, and time controls. Includes a Chess AI with Min-Max algorithm.",
            tech: ["React.js", "Node.js", "Socket.io", "Express.js", "MUI"],
            github: "https://github.com/vikasbhatt12/EliteChess",
            live: "https://elite-chess.vercel.app/",
        },
    ];
    
    const experience = [
        {
            role: "Web Development Intern",
            company: "Tamizhan Skills",
            date: "June 2025 - July 2025",
            description: [
                "Designed and developed multiple responsive front-end websites, including a modern e-commerce page, a startup landing page, and a college club website.",
                "Built a complete blog website with Markdown support.",
                "Engineered a Student Management Dashboard with full CRUD functionality."
            ]
        }
    ];

    const education = [
        {
            degree: "Bachelor of Technology in ECE",
            institution: "Indian Institute of Information Technology Guwahati",
            date: "Dec 2021 - Present"
        },
        {
            degree: "Schooling",
            institution: "Jawahar Navodaya Vidyalaya Kota",
            date: ""
        }
    ];
    
    const achievements = [
        "Achieved (1561) Contest rating on Leetcode",
        "Achieved 2-star rating (1457) on Codechef",
        "Solved 500+ coding problems on LeetCode and GeeksForGeeks"
    ];

    const navLinks = [
        { href: "#about", label: "About" },
        { href: "#skills", label: "Skills" },
        { href: "#projects", label: "Projects" },
        { href: "#experience", label: "Experience" },
        { href: "#contact", label: "Contact" },
    ];

    const NavMenu = () => (
        <div className={`fixed top-0 left-0 w-full h-full bg-gray-900 bg-opacity-95 z-40 flex flex-col items-center justify-center transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-white">
                <XIcon size={32} />
            </button>
            <ul className="flex flex-col space-y-8 text-center">
                {navLinks.map((link) => (
                    <li key={link.href}>
                        <a href={link.href} onClick={() => setIsMenuOpen(false)} className="text-3xl font-semibold text-white hover:text-cyan-400 transition-colors duration-300">{link.label}</a>
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <div className="bg-gray-900 text-gray-200 font-sans leading-relaxed tracking-wide">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-30 bg-gray-900 bg-opacity-70 backdrop-blur-md">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <a href="#" className="text-2xl font-bold text-white">Vikas<span className="text-cyan-400">.dev</span></a>
                    <nav className="hidden md:flex space-x-6 items-center">
                        {navLinks.map(link => (
                             <a key={link.href} href={link.href} className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">{link.label}</a>
                        ))}
                    </nav>
                    <button onClick={() => setIsMenuOpen(true)} className="md:hidden text-white">
                        <MenuIcon size={28} />
                    </button>
                </div>
            </header>
            
            <NavMenu />

            <main className="container mx-auto px-6 pt-24 md:pt-32">
                {/* Hero Section */}
                <section id="home" className="min-h-screen flex flex-col justify-center items-start text-left py-20">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
                        Hi, I'm <span className="text-cyan-400">{user.name}</span>
                    </h1>
                    <h2 className="text-2xl md:text-4xl font-semibold text-gray-300 mb-6">{user.title}</h2>
                    <p className="max-w-3xl text-gray-400 mb-8 text-lg">{user.bio}</p>
                    <div className="flex flex-wrap gap-4">
                        <a href="#contact" className="bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-600 transition-all duration-300 flex items-center gap-2">
                            <MailIcon size={20} /> Contact Me
                        </a>
                        <a href={user.resumeUrl} download="Vikas_Bhatt_Resume.pdf" className="bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-all duration-300 flex items-center gap-2">
                            <DownloadIcon size={20} /> Download Resume
                        </a>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="py-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">About <span className="text-cyan-400">Me</span></h2>
                    <div className="grid md:grid-cols-5 gap-12 items-center">
                        <div className="md:col-span-2">
                            <div className="bg-gray-800 p-2 rounded-lg shadow-lg">
                               <img src={`https://placehold.co/400x400/1a202c/76e6e6?text=VB`} alt={user.name} className="rounded-lg w-full" />
                            </div>
                        </div>
                        <div className="md:col-span-3">
                            <p className="text-gray-400 mb-6">
                                I'm a dedicated developer with a strong foundation in computer science and a specialization in Electronics and Communication Engineering. My journey into web development started with a curiosity to build things for the internet, which has now grown into a full-fledged passion for creating dynamic and user-friendly web applications.
                            </p>
                            <p className="text-gray-400 mb-6">
                                I specialize in the MERN stack (MongoDB, Express.js, React.js, Node.js) and enjoy bringing ideas to life from concept to deployment. I'm a quick learner, a collaborative team player, and I'm always looking for opportunities to grow and take on new challenges.
                            </p>
                            <div className="flex space-x-4">
                                <a href={user.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400"><LinkedinIcon size={28} /></a>
                                <a href={user.contact.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400"><GithubIcon size={28} /></a>
                                <a href={`mailto:${user.contact.email}`} className="text-gray-400 hover:text-cyan-400"><MailIcon size={28} /></a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section id="skills" className="py-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">Technical <span className="text-cyan-400">Skills</span></h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center">
                        {skills.map((skill) => (
                            <div key={skill.name} className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-all duration-300 flex flex-col items-center justify-center space-y-3 shadow-lg hover:shadow-cyan-500/20">
                                <div className="text-cyan-400">{skill.icon}</div>
                                <p className="font-semibold">{skill.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" className="py-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">My <span className="text-cyan-400">Projects</span></h2>
                    <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div key={project.title} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-cyan-500/30 transition-shadow duration-300 flex flex-col">
                                <div className="p-6 flex-grow">
                                    <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                                    <p className="text-gray-400 mb-4 text-sm flex-grow">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tech.map(t => <span key={t} className="bg-gray-700 text-cyan-400 text-xs font-semibold px-2.5 py-1 rounded-full">{t}</span>)}
                                    </div>
                                </div>
                                <div className="bg-gray-700 p-4 flex justify-between items-center">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 font-semibold">
                                        <GithubIcon size={20} /> Code
                                    </a>
                                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 font-semibold">
                                        <ExternalLinkIcon size={20} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Experience & Education Section */}
                <section id="experience" className="py-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">My <span className="text-cyan-400">Journey</span></h2>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3"><BriefcaseIcon className="text-cyan-400" /> Experience</h3>
                            <div className="relative border-l-2 border-cyan-500 pl-6 space-y-10">
                                {experience.map(exp => (
                                    <div key={exp.company} className="relative">
                                        <div className="absolute -left-[1.6rem] top-1 w-4 h-4 bg-cyan-500 rounded-full border-4 border-gray-900"></div>
                                        <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                        <p className="text-cyan-400 font-semibold mb-1">{exp.company}</p>
                                        <p className="text-sm text-gray-500 mb-2">{exp.date}</p>
                                        <ul className="list-disc list-inside text-gray-400 space-y-1">
                                            {exp.description.map((d, i) => <li key={i}>{d}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3"><GraduationCapIcon className="text-cyan-400" /> Education</h3>
                            <div className="relative border-l-2 border-cyan-500 pl-6 space-y-10">
                                {education.map(edu => (
                                    <div key={edu.institution} className="relative">
                                        <div className="absolute -left-[1.6rem] top-1 w-4 h-4 bg-cyan-500 rounded-full border-4 border-gray-900"></div>
                                        <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                                        <p className="text-cyan-400 font-semibold mb-1">{edu.institution}</p>
                                        {edu.date && <p className="text-sm text-gray-500">{edu.date}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
                
                {/* Achievements Section */}
                <section id="achievements" className="py-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">Achievements & <span className="text-cyan-400">Honors</span></h2>
                    <div className="max-w-3xl mx-auto">
                        <ul className="space-y-4">
                            {achievements.map((ach, i) => (
                                <li key={i} className="bg-gray-800 p-4 rounded-lg flex items-center gap-4 shadow-lg">
                                    <AwardIcon className="text-cyan-400 flex-shrink-0" size={24} />
                                    <span className="text-gray-300">{ach}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">Get In <span className="text-cyan-400">Touch</span></h2>
                    <div className="max-w-xl mx-auto text-center">
                        <p className="text-gray-400 mb-8">
                            I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>
                        <a href={`mailto:${user.contact.email}`} className="inline-block bg-cyan-500 text-white font-bold py-4 px-8 rounded-lg hover:bg-cyan-600 transition-all duration-300 text-lg">
                            Say Hello
                        </a>
                        <div className="flex justify-center space-x-6 mt-10">
                            <a href={user.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400"><LinkedinIcon size={32} /></a>
                            <a href={user.contact.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400"><GithubIcon size={32} /></a>
                            <a href={`mailto:${user.contact.email}`} className="text-gray-400 hover:text-cyan-400"><MailIcon size={32} /></a>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-800">
                <div className="container mx-auto px-6 py-6 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} {user.name}. All rights reserved.</p>
                    <p>Designed & Built by Vikas Bhatt</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
