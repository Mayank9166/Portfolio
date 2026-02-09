import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FORM_ACTION = 'https://formsubmit.co/mayanksaini9166@gmail.com';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ContactForm = () => {
  const [status, setStatus] = useState('idle');
  const [focused, setFocused] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ACTION, {
        method: 'POST',
        body: data,
      });

      if (res.ok) {
        setStatus('sent');
        form.reset();
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('fallback');
        const popup = window.open('', '_blank');
        if (popup) {
          form.submit();
        } else {
          setStatus('error');
        }
      }
    } catch (err) {
      setStatus('fallback');
      const popup = window.open('', '_blank');
      if (popup) {
        form.submit();
      } else {
        setStatus('error');
      }
    }
  };

  return (
    <motion.form
      action={FORM_ACTION}
      method="POST"
      onSubmit={handleSubmit}
      target="_blank"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="w-full max-w-2xl mx-auto bg-gradient-to-br from-blue-50 to-purple-50 dark:from-dark-700 dark:to-dark-800 p-8 rounded-2xl border border-blue-100 dark:border-dark-600 shadow-lg"
    >
      <input type="hidden" name="_subject" value="New contact from portfolio site" />
      <input type="hidden" name="_captcha" value="false" />

      <div className="space-y-5">
        <motion.h3 variants={itemVariants} className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Let's Connect 💬
        </motion.h3>

        {/* Name & Email Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div variants={itemVariants}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Name</label>
            <motion.input
              name="name"
              required
              placeholder="John Doe"
              onFocus={() => setFocused('name')}
              onBlur={() => setFocused(null)}
              whileFocus={{ scale: 1.02 }}
              className={`w-full px-4 py-3 rounded-lg border-2 bg-white dark:bg-dark-800 text-gray-900 dark:text-white transition-all duration-300 text-sm font-medium placeholder-gray-400 ${
                focused === 'name'
                  ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                  : 'border-gray-200 dark:border-dark-700 hover:border-gray-300 dark:hover:border-dark-600'
              }`}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Email</label>
            <motion.input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              whileFocus={{ scale: 1.02 }}
              className={`w-full px-4 py-3 rounded-lg border-2 bg-white dark:bg-dark-800 text-gray-900 dark:text-white transition-all duration-300 text-sm font-medium placeholder-gray-400 ${
                focused === 'email'
                  ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                  : 'border-gray-200 dark:border-dark-700 hover:border-gray-300 dark:hover:border-dark-600'
              }`}
            />
          </motion.div>
        </div>

        {/* Message */}
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Message</label>
          <motion.textarea
            name="message"
            required
            rows={5}
            placeholder="Tell me about your project or just say hi..."
            onFocus={() => setFocused('message')}
            onBlur={() => setFocused(null)}
            whileFocus={{ scale: 1.02 }}
            className={`w-full px-4 py-3 rounded-lg border-2 bg-white dark:bg-dark-800 text-gray-900 dark:text-white transition-all duration-300 text-sm font-medium placeholder-gray-400 resize-none ${
              focused === 'message'
                ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                : 'border-gray-200 dark:border-dark-700 hover:border-gray-300 dark:hover:border-dark-600'
            }`}
          />
        </motion.div>

        {/* Submit Button */}
        <motion.div variants={itemVariants} className="flex pt-4">
          <motion.button
            type="submit"
            disabled={status === 'sending'}
            whileHover={{ scale: status === 'sending' ? 1 : 1.05 }}
            whileTap={{ scale: status === 'sending' ? 1 : 0.95 }}
            className="w-full px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl text-base"
          >
            {status === 'sending' ? (
              <span className="flex items-center justify-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                />
                Sending...
              </span>
            ) : (
              '✓ Send Message'
            )}
          </motion.button>
        </motion.div>

        {/* Status Messages */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: status !== 'idle' ? 1 : 0, y: status !== 'idle' ? 0 : -10 }}
          transition={{ duration: 0.3 }}
          className="text-center text-sm h-6"
        >
          {status === 'sent' && (
            <span className="text-green-600 dark:text-green-400 font-semibold">✓ Message sent — Successfully</span>
          )}
          {status === 'fallback' && (
            <span className="text-yellow-600 dark:text-yellow-400 font-semibold">
              Opening form in a new tab...
            </span>
          )}
          {status === 'error' && (
            <span className="text-red-600 dark:text-red-400 font-semibold">
              Unable to send. Reach out on LinkedIn instead.
            </span>
          )}
        </motion.div>
      </div>
    </motion.form>
  );
};

export default ContactForm;
