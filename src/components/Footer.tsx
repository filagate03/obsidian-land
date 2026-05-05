import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] relative overflow-hidden pt-32 pb-8 px-8 md:px-16" id="footer">
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C9A86A]/30 to-transparent absolute top-0 left-0" />
      
      <div className="flex flex-col md:flex-row justify-between items-start mb-32 z-10 relative">
        <div className="mb-12 md:mb-0">
          <p className="font-serif text-2xl italic text-[#EDE6D8] mb-4">Atelier Obsidian</p>
          <p className="font-sans text-[10px] uppercase tracking-widest text-[#A8A095]">Moscow, Russia</p>
          <p className="font-sans text-[10px] uppercase tracking-widest text-[#A8A095]">Showroom by appointment only</p>
        </div>

        <div className="flex gap-16">
          <div className="flex flex-col gap-4">
            <a href="#" className="font-sans text-[10px] uppercase tracking-widest text-[#A8A095] hover:text-[#C9A86A] transition-colors relative group">
              Instagram
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C9A86A] transition-all group-hover:w-full" />
            </a>
            <a href="#" className="font-sans text-[10px] uppercase tracking-widest text-[#A8A095] hover:text-[#C9A86A] transition-colors relative group">
              Telegram
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C9A86A] transition-all group-hover:w-full" />
            </a>
            <a href="#" className="font-sans text-[10px] uppercase tracking-widest text-[#A8A095] hover:text-[#C9A86A] transition-colors relative group">
              Pinterest
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C9A86A] transition-all group-hover:w-full" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-0 text-center w-full flex justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="font-serif text-[15vw] leading-none tracking-tighter text-[#1a1a1a] font-bold">
          OBSIDIAN
        </h1>
      </div>
    </footer>
  );
}
