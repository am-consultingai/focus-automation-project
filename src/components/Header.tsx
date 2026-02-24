import { motion } from 'motion/react';

export default function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full py-6 px-4 md:px-8 flex justify-between items-center bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100"
    >
      <a 
        href="https://www.amconsultingai.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 hover:opacity-80 transition-opacity"
      >
        <img 
          src="https://github.com/israelichamberit-cmd/images/blob/main/AM_Logo.png?raw=true" 
          alt="AM Consulting Logo" 
          className="h-12 md:h-16 object-contain"
        />
      </a>
      
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400 font-medium hidden md:block">עבור</span>
        <img 
          src="https://github.com/israelichamberit-cmd/images/blob/main/focus/focus_logo.png?raw=true" 
          alt="Focus Logo" 
          className="h-10 md:h-14 object-contain"
        />
      </div>
    </motion.header>
  );
}
