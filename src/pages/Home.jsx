import Hero from '../components/Hero';
import SectionWrapper from '../components/SectionWrapper';
import Marquee from '../components/Marquee';
import CodingProfiles from '../components/CodingProfiles';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import ContactForm from '../components/ContactForm';
import { motion } from 'framer-motion';
import { codingProfiles } from '../data/profiles';
import { projects } from '../data/projects';

const Home = () => {
  // Tech stack for marquee
  const techStack = [
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'JavaScript', icon: '📘' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Docker', icon: '🐳' },
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'JavaScript', icon: '📘' },
    { name: 'TypeScript', icon: '💙' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Docker', icon: '🐳' },
    { name: 'AWS', icon: '☁️' },
    { name: 'FastAPI', icon: '⚡' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'MySQL', icon: '🗄️' },
    { name: 'TailwindCSS', icon: '🎨' },
    { name: 'Python', icon: '🐍' },
    { name: 'REST API', icon: '🔌' },
    { name: 'Git', icon: '🌳' },
    { name: 'GitHub', icon: '🐙' },
    { name: 'Express.js', icon: '🚀' },
    { name: 'Firebase', icon: '🔥' },
    { name: 'HTML5', icon: '🏷️' },
    { name: 'CSS3', icon: '🎀' },
    { name: 'Framer Motion', icon: '✨' },
    { name: 'Redux', icon: '🔄' },
    { name: 'Vite', icon: '⚡' },
    { name: 'Linux', icon: '🐧' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
      {/* Hero Section */}
      <Hero />

      {/* Tech Stack Marquee */}
      <SectionWrapper noStagger id="tech-stack" className="bg-gradient-to-b from-blue-50/30 to-transparent dark:from-blue-950/20 dark:to-transparent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
              Tech Stack
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Technologies and tools I work with regularly
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 overflow-hidden">
            <Marquee items={techStack} speed={25} />
          </div>
        </div>
      </SectionWrapper>

      {/* Coding Profiles Section */}
      <SectionWrapper id="profiles" className="bg-gradient-to-b from-transparent to-purple-50/30 dark:to-purple-950/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
              Coding Profiles
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Check out my competitive programming and open-source profiles
            </p>
          </div>
          <CodingProfiles profiles={codingProfiles} />
        </div>
      </SectionWrapper>

      {/* Experience Section (replaced GitHub Stats) */}
      <SectionWrapper id="experience" className="bg-gradient-to-b from-pink-50/30 to-transparent dark:from-pink-950/20 dark:to-transparent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
              Experience
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Roles I've held and key responsibilities
            </p>
          </div>
          <Experience />
        </div>
      </SectionWrapper>

      {/* Projects Section */}
      <SectionWrapper id="projects" className="bg-gradient-to-b from-transparent to-blue-50/30 dark:to-blue-950/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A selection of my recent projects showcasing my skills and expertise
            </p>
          </div>
          <Projects projects={projects} />
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper id="contact" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-900 dark:via-purple-900 dark:to-pink-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6"
          >
            Let's Work Together 🚀
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-blue-50 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Have a project in mind? I'd love to help bring it to life. Let's create something amazing together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row gap-8 justify-center items-center lg:items-stretch"
          >
            <div className="w-full lg:flex-1">
              <ContactForm />
            </div>
            <motion.div
              className="flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="https://www.linkedin.com/in/mayank9166/"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 rounded-xl font-bold text-lg text-blue-600 bg-white hover:bg-gray-50 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2 backdrop-blur-sm hover:scale-105"
              >
                <span>💼 Connect on LinkedIn</span>
                <motion.span
                  className="text-xl"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-300 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center space-y-4">
            <p className="text-lg font-semibold">Mayank Saini</p>
            <p className="text-sm">
              Full Stack Developer | Problem Solver | Tech Enthusiast
            </p>
            <div className="flex justify-center gap-6 pt-4">
              <a href="https://x.com/MayankSaini007P" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
              <a href="https://www.linkedin.com/in/mayank9166/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://github.com/Mayank9166" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            </div>
            <p className="text-xs text-gray-500 pt-4">
              © 2024 Mayank Saini. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
