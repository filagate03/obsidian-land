import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const collections = [
  {
    id: "noir",
    title: "Noir",
    desc: "Чёрное дерево, патинированная бронза",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "esmeralda",
    title: "Esmeralda",
    desc: "Изумрудный бархат, латунь",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop"
  },
  {
    id: "patrimonio",
    title: "Patrimonio",
    desc: "Мрамор Grand Antique, кожа, дуб",
    img: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=2664&auto=format&fit=crop"
  },
  {
    id: "custom",
    title: "Custom",
    desc: "Индивидуальные проекты резиденций",
    img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2670&auto=format&fit=crop"
  }
];

export function Collections() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className="h-[300vh] bg-[#0A0A0A] relative">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        
        <div className="px-8 md:px-16 mb-12">
          <h2 className="text-[10px] md:text-sm tracking-[0.2em] font-sans uppercase text-[#A8A095] mb-4">
            Collections \ 01
          </h2>
          <h3 className="font-serif text-4xl md:text-7xl">Архитектура покоя</h3>
        </div>

        <motion.div style={{ x }} className="flex gap-8 md:gap-16 px-8 md:px-16">
          {collections.map((item, index) => (
            <motion.div 
              key={item.id}
              className="relative w-[80vw] md:w-[40vw] h-[50vh] md:h-[60vh] shrink-0 group filter grayscale-[30%] hover:grayscale-0 transition-all duration-700"
              data-cursor="VIEW"
            >
              <div className="w-full h-full overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700" />
              <div className="absolute bottom-0 left-0 p-8 flex flex-col justify-end w-full bg-gradient-to-t from-black/80 to-transparent">
               <div className="h-[1px] w-0 bg-[#C9A86A] mb-4 group-hover:w-full transition-all duration-700 ease-out" />
                <h4 className="font-serif text-3xl md:text-5xl mb-2 italic tracking-wide">{item.title}</h4>
                <p className="font-sans text-xs uppercase tracking-widest text-[#A8A095]">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
