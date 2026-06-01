import { data } from '../../data';
import { Calendar, Users, Trophy, Flag } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EventsSection() {
  const icons = [Trophy, Flag, Users];

  return (
    <section id="events" className="min-h-screen py-24 bg-transparent border-y border-white/5 relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://nuerburgringbilder.shop/images/teaser/5-raeder-in-der-luft.png" 
          alt="Events Background"
          className="w-full h-full object-cover opacity-30 fixed top-0 left-0 -z-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/80 to-deep-black/20 fixed top-0 left-0 -z-10" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4 text-[#f5f5f5] drop-shadow-lg">烽火连天 <span className="text-racing-red">Events</span></h2>
          <p className="text-white/80 text-sm tracking-wide drop-shadow-md">全年各项顶级赛事与公众体验日在此汇聚。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.events.map((evt, idx) => {
            const Icon = idx === 0 ? Trophy : idx === 1 ? Calendar : Users;
            return (
              <Link to={`/event/${evt.id}`} key={idx} className="group bg-black/40 backdrop-blur-md p-8 border border-white/20 rounded-xl hover:border-racing-red/50 hover:bg-black/60 transition-all block cursor-pointer shadow-xl">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center mb-6 group-hover:bg-racing-red rounded-lg transition-colors border border-white/10">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-bold uppercase text-[#f5f5f5] mb-1 tracking-widest">{evt.name}</h3>
                <h4 className="text-[10px] font-mono text-white/50 mb-6 uppercase block">{evt.title}</h4>
                <p className="text-white/70 text-[11px] leading-relaxed uppercase">{evt.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
