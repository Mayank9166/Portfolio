import { motion } from 'framer-motion';
import { staggerContainer } from '../animations/motionVariants';

const SectionWrapper = ({ 
  children, 
  className = '', 
  id = '',
  noStagger = false 
}) => {
  return (
    <motion.section
      id={id}
      initial="initial"
      whileInView="animate"
      exit="exit"
      variants={!noStagger ? staggerContainer : undefined}
      viewport={{ once: true, amount: 0.2 }}
      className={`w-full py-16 md:py-24 lg:py-32 ${className}`}
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;
