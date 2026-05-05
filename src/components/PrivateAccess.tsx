import { motion } from "framer-motion";

export function PrivateAccess() {
  return (
    <section className="bg-[#0A0A0A] py-40 px-8 md:px-16 border-t border-[#1a1a1a]" id="access">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-[10px] md:text-sm tracking-[0.2em] font-sans uppercase text-[#C9A86A] mb-8">
          Private Access
        </h2>
        <h3 className="font-serif text-4xl md:text-6xl mb-6">Доступ к коллекциям — по приглашению</h3>
        <p className="font-sans text-sm text-[#A8A095] mb-16">
          Мы работаем с закрытым кругом клиентов. Заполните форму, и наш арт-директор свяжется с вами для обсуждения проекта.
        </p>

        <form className="space-y-12 text-left">
          <div className="relative group">
            <input 
              type="text" 
              required
              className="w-full bg-transparent border-b border-[#333] py-4 font-sans text-sm text-white focus:outline-none focus:border-[#C9A86A] transition-colors peer"
              placeholder=" "
            />
            <label className="absolute left-0 top-4 font-sans text-xs uppercase tracking-widest text-[#A8A095] peer-focus:-translate-y-6 peer-focus:text-[#C9A86A] peer-focus:text-[10px] peer-valid:-translate-y-6 peer-valid:text-[10px] transition-all">
              Имя
            </label>
          </div>
          
          <div className="relative group">
            <input 
              type="text" 
              required
              className="w-full bg-transparent border-b border-[#333] py-4 font-sans text-sm text-white focus:outline-none focus:border-[#C9A86A] transition-colors peer"
              placeholder=" "
            />
            <label className="absolute left-0 top-4 font-sans text-xs uppercase tracking-widest text-[#A8A095] peer-focus:-translate-y-6 peer-focus:text-[#C9A86A] peer-focus:text-[10px] peer-valid:-translate-y-6 peer-valid:text-[10px] transition-all">
              Телефон
            </label>
          </div>

           <div className="relative group">
            <input 
              type="text" 
              className="w-full bg-transparent border-b border-[#333] py-4 font-sans text-sm text-white focus:outline-none focus:border-[#C9A86A] transition-colors peer"
              placeholder=" "
            />
            <label className="absolute left-0 top-4 font-sans text-xs uppercase tracking-widest text-[#A8A095] peer-focus:-translate-y-6 peer-focus:text-[#C9A86A] peer-focus:text-[10px] peer-valid:-translate-y-6 peer-valid:text-[10px] transition-all">
              Информация о проекте
            </label>
          </div>

          <div className="pt-8 text-center">
            <button 
              type="button"
              className="relative overflow-hidden group font-sans text-xs uppercase tracking-[0.2em] border border-[#C9A86A] text-[#C9A86A] px-12 py-4"
              data-cursor="SUBMIT"
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-500">Request Access →</span>
              <div className="absolute inset-0 bg-[#C9A86A] transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-in-out" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
