import { motion } from 'framer-motion';

const Marquee = ({ 
  items = [],
  speed = 20,
  className = ''
}) => {
  const marqueeVariants = {
    animate: {
      x: [-1000, 0],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: 'loop',
          duration: speed,
          ease: 'linear',
        },
      },
    },
  };

  return (
    <div className={`w-full overflow-hidden bg-gradient-to-r from-transparent via-blue-50/10 to-transparent dark:via-blue-950/10 ${className}`}>
      {/* Gradient overlay left */}
      <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white dark:from-dark-900 to-transparent z-10 pointer-events-none" />
      
      {/* Gradient overlay right */}
      <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white dark:from-dark-900 to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-8 md:gap-12 py-8 md:py-12 whitespace-nowrap"
        variants={marqueeVariants}
        animate="animate"
        initial={{ x: 0 }}
      >
        {/* First set */}
        {items.map((item, index) => (
          <div
            key={`first-${index}`}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200/30 dark:border-blue-800/30 hover:border-blue-400/60 dark:hover:border-blue-700/60 transition-colors duration-300 cursor-pointer"
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-semibold text-gray-700 dark:text-gray-200">{item.name}</span>
          </div>
        ))}

        {/* Duplicate set for seamless loop */}
        {items.map((item, index) => (
          <div
            key={`second-${index}`}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200/30 dark:border-blue-800/30 hover:border-blue-400/60 dark:hover:border-blue-700/60 transition-colors duration-300 cursor-pointer"
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-semibold text-gray-700 dark:text-gray-200">{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
