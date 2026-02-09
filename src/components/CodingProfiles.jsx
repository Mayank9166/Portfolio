import { motion } from 'framer-motion';
import { staggerItem, glowHover } from '../animations/motionVariants';

const CodingProfiles = ({ profiles = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {profiles.map((profile, index) => (
        <motion.a
          key={profile.id}
          href={profile.profileLink}
          target="_blank"
          rel="noopener noreferrer"
          variants={staggerItem}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative h-full"
        >
          <motion.div
            {...glowHover}
            className={`h-full p-6 rounded-xl bg-gradient-to-br ${profile.color} opacity-0 group-hover:opacity-100 blur-xl absolute inset-0 transition-opacity duration-300`}
          />
          
          <div className="relative h-full p-6 rounded-xl bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 hover:border-gray-300 dark:hover:border-dark-600 transition-colors duration-300 flex flex-col justify-between backdrop-blur-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{profile.icon}</div>
              <div className="text-2xl">⬈</div>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                {profile.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 truncate">
                @{profile.username}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                {profile.stats}
              </p>
              <p className="text-sm flex items-center gap-1 text-yellow-500">
                {profile.rating}
              </p>
            </div>
          </div>
        </motion.a>
      ))}
    </div>
  );
};

export default CodingProfiles;
