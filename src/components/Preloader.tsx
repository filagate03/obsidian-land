import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000); // 3 second cinematic loader
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.5, duration: 1 }}
      className="fixed inset-0 z-[9999] bg-[#0A0A0A] flex items-center justify-center pointer-events-none"
    >
      <div className="overflow-hidden">
        <motion.h1 
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl md:text-7xl italic text-[#C9A86A] tracking-[0.2em]"
        >
          ATELIER OBSIDIAN
        </motion.h1>
      </div>
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/2 left-[10%] right-[10%] md:left-[25%] md:right-[25%] h-[1px] bg-[#C9A86A] transform -translate-y-1/2 origin-left mix-blend-difference"
      />
    </motion.div>
  );
}
