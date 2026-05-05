import { motion } from "framer-motion";

export function Manifesto() {
  return (
    <section className="min-h-screen bg-[#0F2A22] flex items-center justify-center p-8 md:p-24 relative overflow-hidden">
      {/* Subtle texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}
      ></div>

      <div className="max-w-5xl mx-auto z-10 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl md:text-6xl lg:text-7xl leading-snug tracking-tight italic text-[#EDE6D8]"
        >
          Мы не делаем мебель. 
          <br className="hidden md:block" />
          Мы создаём предметы, 
          <br className="hidden md:block" />
          которые <span className="text-[#C9A86A]">переживут</span> своих владельцев.
        </motion.p>
      </div>
    </section>
  );
}
