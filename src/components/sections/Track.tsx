import { data } from '../../data';
import { motion } from 'motion/react';
import { AlertTriangle, Info, Map } from 'lucide-react';
import { Link } from 'react-router-dom';

export function TrackSection() {
  return (
    <section id="track" className="min-h-screen py-24 bg-transparent relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://nuerburgringbilder.shop/pictures/thumb/9907-2ef7b17e72d76f823dc0c5cd4be726c8.jpg" 
          alt="Track Background"
          className="w-full h-full object-cover opacity-30 fixed top-0 left-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/80 to-deep-black/20 fixed top-0 left-0" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4 text-[#f5f5f5] drop-shadow-lg">赛道探秘 <span className="text-nurburg-green">The Track</span></h2>
          <p className="text-white/80 max-w-2xl text-sm leading-relaxed drop-shadow-md">{data.track.nordschleife.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="bg-black/40 backdrop-blur-md p-8 border border-white/20 rounded-xl shadow-2xl">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-nurburg-green mb-4 drop-shadow-md">北环 (Nordschleife)</h3>
              <div className="mb-8 aspect-video overflow-hidden border border-white/20 rounded-lg group cursor-pointer relative shadow-inner">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={data.track.nordschleife.img}
                  alt="Nordschleife"
                  className="w-full h-full object-contain p-4 transform group-hover:scale-105 transition-transform duration-700 bg-white/5 opacity-80 group-hover:opacity-100"
                />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-nurburg-green mb-6 flex items-center drop-shadow-md">
                <Map className="w-5 h-5 mr-3 text-nurburg-green opacity-80" />
                Legendary Corners / 经典弯道
              </h3>
              <div className="space-y-4">
                {data.track.nordschleife.corners.map((corner, idx) => (
                  <Link to={`/corner/${corner.id}`} key={idx} className="block border-l-4 border-l-white/20 pl-4 hover:border-l-nurburg-green transition-all bg-white/5 hover:bg-black/40 p-4 py-3 group cursor-pointer rounded-r-lg backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="text-sm font-bold text-white/90 group-hover:text-nurburg-green transition-colors">{corner.name}</h4>
                      <div className="flex space-x-1 drop-shadow-md">
                        {[...Array(5)].map((_, i) => (
                          <AlertTriangle key={i} className={`w-3 h-3 ${i < corner.danger ? 'text-racing-red' : 'text-white/20'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-white/60 text-[10px] uppercase mt-1 leading-relaxed">{corner.desc}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-black/40 backdrop-blur-md p-8 border border-white/20 rounded-xl shadow-2xl h-full flex flex-col">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-racing-red mb-4 drop-shadow-md">大奖赛赛道 (GP-Strecke)</h3>
              <div className="mb-6 aspect-video overflow-hidden border border-white/20 rounded-lg group cursor-pointer relative shadow-inner">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={data.track.gp.img}
                  alt="GP-Strecke"
                  className="w-full h-full object-contain p-4 transform group-hover:scale-105 transition-transform duration-700 bg-white/5 opacity-80 group-hover:opacity-100"
                />
              </div>
              <p className="text-white/80 text-[11px] leading-relaxed uppercase tracking-wider">{data.track.gp.description}</p>
            </div>
        </div>
      </div>
    </section>
  );
}
