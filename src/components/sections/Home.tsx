import { data } from '../../data';
import { motion } from 'motion/react';
import { Activity, Flag, Route, Mountain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function HomeSection() {
  const navigate = useNavigate();

  return (
    <section id="home" className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 bg-deep-black">
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-black/50 via-transparent to-transparent z-10" />
        <img 
          src="https://nuerburgringbilder.shop/pictures/thumb/220-907baebbc7cbd84109b0a155c91f93e8.jpg" 
          alt="Nurburgring Track"
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-racing-red animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#f5f5f5]">OPEN / 开放中 (Nordschleife)</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[10rem] font-black italic uppercase leading-none tracking-tighter mb-4 drop-shadow-2xl">
            {data.home.title}
          </h1>
          <p className="text-xl md:text-3xl text-racing-red font-black italic tracking-widest uppercase mb-12 drop-shadow-lg">
            {data.home.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {data.home.stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="bg-black/40 backdrop-blur-md p-6 border border-white/20 rounded-xl shadow-2xl"
              >
                <div className="text-4xl md:text-5xl font-mono font-black italic text-white mb-2">
                  {stat.value} <span className="text-lg text-white/50 font-mono italic">{stat.unit}</span>
                </div>
                <div className="text-[10px] text-white/50 uppercase font-bold tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => navigate('/track')} className="bg-racing-red/80 backdrop-blur-md hover:bg-racing-red border border-racing-red/50 transition-all shadow-[0_0_20px_rgba(225,29,72,0.3)] text-white px-8 py-4 font-black uppercase tracking-[0.2em] inline-flex items-center text-sm rounded-lg">
              <Route className="w-5 h-5 mr-3" />
              探索赛道
            </button>
            <button onClick={() => navigate('/fame')} className="bg-black/40 backdrop-blur-md border border-white/20 hover:bg-white/10 transition-colors text-white px-8 py-4 font-black uppercase tracking-[0.2em] inline-flex items-center text-sm rounded-lg">
              <Flag className="w-5 h-5 mr-3" />
              查看圈速榜
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
