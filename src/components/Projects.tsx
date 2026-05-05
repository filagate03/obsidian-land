import { motion } from "framer-motion";

const projects = [
  { img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2669&auto=format&fit=crop", title: "Villa M", location: "Como", year: "2025" },
  { img: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=2574&auto=format&fit=crop", title: "Penthouse O", location: "Moscow", year: "2024" },
  { img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2670&auto=format&fit=crop", title: "Chalet N", location: "Courchevel", year: "2026" }
];

export function Projects() {
  return (
    <section className="bg-[#0A0A0A] py-32 px-8 md:px-16" id="projects">
      <div className="flex flex-col md:flex-row justify-between items-start mb-24">
        <div>
           <h2 className="text-[10px] md:text-sm tracking-[0.2em] font-sans uppercase text-[#A8A095] mb-4">
            Residences \ 02
          </h2>
          <h3 className="font-serif text-4xl md:text-6xl text-balance">Личные пространства</h3>
        </div>
        <p className="font-sans text-sm tracking-wide text-[#A8A095] mt-8 md:mt-0 max-w-sm">
          Мы создаем не просто мебель, мы формируем архитектуру жизни для тех самых пространств.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
        {projects.map((proj, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: idx * 0.2 }}
            className={`group ${idx % 2 === 1 ? 'md:mt-48' : ''}`}
            data-cursor="OPEN"
          >
            <div className="overflow-hidden aspect-[3/4] relative">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                src={proj.img} 
                className="w-full h-full object-cover filter grayscale-[15%] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="mt-6 flex justify-between items-start">
              <h4 className="font-serif text-2xl tracking-wide">{proj.title}</h4>
              <div className="text-right">
                <p className="font-sans text-[10px] uppercase tracking-widest text-[#A8A095]">{proj.location}</p>
                <p className="font-sans text-[10px] uppercase tracking-widest text-[#A8A095]">{proj.year}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
