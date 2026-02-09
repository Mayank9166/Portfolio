import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const AnimatedText = ({ 
  texts = ['Full Stack Developer'],
  speed = 100,
  delay = 1500,
  className = ''
}) => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorOpacity, setCursorOpacity] = useState(1);

  // Typing effect
  useEffect(() => {
    const currentText = texts[textIndex];
    let timer;

    if (!isDeleting && displayText.length < currentText.length) {
      timer = setTimeout(() => {
        setDisplayText(currentText.substring(0, displayText.length + 1));
      }, speed);
    } else if (isDeleting && displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(displayText.substring(0, displayText.length - 1));
      }, speed / 2);
    } else if (!isDeleting && displayText.length === currentText.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, delay);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, texts, speed, delay]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setCursorOpacity((prev) => (prev === 1 ? 0.5 : 1));
    }, 500);

    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`inline-block ${className}`}
    >
      <span className="inline-block">
        {displayText}
        <motion.span
          animate={{ opacity: cursorOpacity }}
          transition={{ duration: 0.3 }}
          className="inline-block w-[2px] h-[1.2em] ml-1 bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </span>
    </motion.div>
  );
};

export default AnimatedText;
