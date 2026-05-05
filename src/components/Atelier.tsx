import { motion } from "framer-motion";

export function Atelier() {
  return (
    <section className="bg-[#1B3A2F] py-32 px-8 md:px-16 relative overflow-hidden" id="atelier">
       <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-[10px] md:text-sm tracking-[0.2em] font-sans uppercase text-[#A8A095] mb-4">
              Atelier \ 03
            </h2>
            <h3 className="font-serif text-4xl md:text-7xl mb-12">Таинство создания</h3>
            
            <div className="space-y-12">
              {[
                { title: "40+", desc: "Мастеров высшей категории" },
                { title: "600ч", desc: "Минимум на один диван" },
                { title: "Origin", desc: "Дерево из Италии, кожа из Тосканы, фурнитура из Парижа" }
              ].map((stat, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  key={i}
                  className="border-t border-[#C9A86A]/20 pt-4"
                >
                  <p className="font-serif text-3xl text-[#C9A86A] mb-2">{stat.title}</p>
                  <p className="font-sans text-xs uppercase tracking-widest text-[#EDE6D8]">{stat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2 aspect-[4/5] overflow-hidden relative">
             <motion.img 
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2669&auto=format&fit=crop"
                className="w-full h-full object-cover filter blur-[2px] hover:blur-none transition-all duration-1000 grayscale brightness-75"
                data-cursor="PLAY"
             />
          </div>

       </div>
    </section>
  );
}
