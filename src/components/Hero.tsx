import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-black">
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1618219740975-d40978bb7378?q=80&w=2564&auto=format&fit=crop" 
          alt="Luxury living room" 
          className="w-full h-full object-cover opacity-60"
        />
      </motion.div>

      <div className="relative z-20 h-full flex flex-col justify-between p-8 md:p-16">
        <header className="flex justify-between items-center w-full">
          <div className="text-[10px] md:text-sm tracking-[0.2em] font-sans uppercase text-[#A8A095]">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              Atelier · Moscow
            </motion.span>
          </div>
          <button data-cursor="MENU" className="text-[10px] md:text-sm tracking-[0.2em] font-sans uppercase hover:text-[#C9A86A] transition-colors">
            Menu
          </button>
        </header>

        <div className="flex flex-col items-center justify-center text-center flex-1">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-8xl lg:text-[140px] leading-[0.9] tracking-tight mb-6"
          >
            Мебель, которую<br/>
            <span className="italic font-light relative inline-block pb-1 md:pb-3">
              невозможно
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 2.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 bottom-0 w-full h-[2px] bg-[#C9A86A] origin-left"
              />
            </span> купить<br/>
            случайно
          </motion.h1>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex justify-between items-end w-full"
        >
          <div className="text-[10px] tracking-[0.2em] font-sans uppercase text-[#A8A095]">
            Est. 2026
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.2em] font-sans uppercase text-[#A8A095]">
              Scroll
            </span>
            <div className="h-12 w-[1px] bg-gradient-to-b from-[#C9A86A] to-transparent overflow-hidden">
              <motion.div 
                animate={{ y: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="w-full h-1/2 bg-white"
              />
            </div>
          </div>
          <div className="text-[10px] tracking-[0.2em] font-sans uppercase text-[#A8A095] text-right">
            Private <br/> Access
          </div>
        </motion.div>
      </div>
    </section>
  );
}
