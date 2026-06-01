import { data } from '../../data';
import { motion } from 'motion/react';

export function HistorySection() {
  return (
    <section id="history" className="min-h-screen py-24 bg-transparent relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://nuerburgringbilder.shop/images/teaser/6-nuerburg.png" 
          alt="History Background"
          className="w-full h-full object-cover opacity-30 fixed top-0 left-0 -z-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/80 to-deep-black/20 fixed top-0 left-0 -z-10" />
      </div>
      
       {/* Background decorative line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4 text-[#f5f5f5] drop-shadow-lg">传奇岁月 <span className="text-white/60">History</span></h2>
          <p className="text-white/80 text-sm tracking-wide drop-shadow-md">百年赛道，见证赛车工业的兴衰与神话。</p>
        </div>

        <div className="space-y-16">
          {data.history.map((event, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row items-center cursor-default ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="w-full md:w-1/2 flex flex-col justify-center px-8 text-center md:text-left">
                <div className={`flex flex-col bg-black/40 backdrop-blur-md p-8 border border-white/20 rounded-xl shadow-2xl ${idx % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} transition-transform hover:scale-105`}>
                  <span className="text-racing-red font-mono font-black italic text-4xl mb-2 drop-shadow-md">{event.year}</span>
                  <h3 className="text-xl font-bold uppercase tracking-widest text-[#f5f5f5] mb-3">{event.title}</h3>
                  <p className="text-white/70 text-[11px] uppercase tracking-wider leading-relaxed max-w-sm">{event.desc}</p>
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center w-8">
                <div className="w-4 h-4 bg-black/80 backdrop-blur-md rounded-full border-2 border-white/30 box-content z-10 flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                   <div className="w-2 h-2 bg-racing-red rounded-full" />
                </div>
              </div>
              <div className="w-full md:w-1/2 p-4 hidden md:block">
                <img 
                   src={event.img}
                   alt={event.title}
                   className="aspect-video w-full max-w-sm bg-black/40 object-cover opacity-80 hover:opacity-100 transition-all duration-500 mx-auto rounded border border-white/20 shadow-2xl hover:scale-105" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
