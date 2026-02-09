import React from 'react';
import { motion } from 'framer-motion';

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const defaultEntries = [
  {
    id: 'e1',
    role: 'SDE Intern',
    org: 'The Cigna (Evenorth) Healthcare',
    date: 'July 2025 - Jan 2026',
    bullets: ['Worked on Docker/Containerization', 'Developed Python(FastAPI) APIs', 'Implemented AWS Services'],
  },
  {
    id: 'e2',
    role: 'Full Stack Web Developer Intern',
    org: 'Crazyjump Private Limited',
    date: 'Mar 2025 - Jun 2025',
    bullets: ['Built full-stack features using React + Node', 'Implemented RESTful APIs and database integrations'],
  },
  {
    id: 'e3',
    role: 'Coding Club Lead',
    org: 'IIIT Bhagalpur/Coding Club',
    date: 'Feb 2024 - Feb 2025',
    bullets: ['Organized Contest', 'Mentored members'],
  },
];

/**
 * Experience timeline component.
 * Props:
 * - `entries` : array of { id, role, org, date, bullets }
 * If no entries provided, `defaultEntries` will be used so the UI shows a preview.
 */
const Experience = ({ entries = defaultEntries }) => {
  return (
    <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
      <div className="relative pl-8 md:pl-12">
        {/* Vertical line */}
        <div className="hidden md:block absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-300 to-purple-300 opacity-30" />

        <div className="space-y-8">
          {entries.map((exp) => (
            <motion.div key={exp.id} variants={item} className="relative">
              {/* Dot */}
              <div className="absolute -left-1.5 md:-left-6 top-2 md:top-4">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-blue-600 shadow-md"></div>
              </div>

              <div className="bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-lg p-4 md:p-6 md:ml-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{exp.role}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{exp.org}</p>
                  </div>
                  {exp.date && <p className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{exp.date}</p>}
                </div>

                {exp.bullets && (
                  <ul className="mt-3 list-disc list-inside text-sm text-gray-700 dark:text-gray-200 space-y-1">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
