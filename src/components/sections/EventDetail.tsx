import { useParams, Link } from 'react-router-dom';
import { data } from '../../data';
import { ArrowLeft } from 'lucide-react';

export function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const event = data.events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-deep-black text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-widest mb-4">EVENT NOT FOUND</h2>
          <Link to="/events" className="text-racing-red hover:text-white transition-colors flex items-center justify-center gap-2 text-sm uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> 返回赛事列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-white relative z-10 w-full overflow-x-hidden">
      <div className="relative h-[60vh] w-full overflow-hidden">
        <img 
          src={event.img} 
          alt={event.name} 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link to="/events" className="inline-flex items-center bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white/80 hover:text-white transition-colors mb-8 text-xs font-bold uppercase tracking-widest shadow-lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回赛事列表
            </Link>
            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4 text-[#f5f5f5] drop-shadow-2xl">
              {event.name}
            </h1>
            <p className="text-2xl font-mono text-racing-red tracking-widest uppercase drop-shadow-lg">
              {event.title}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="bg-black/60 backdrop-blur-xl p-8 md:p-12 border-l-4 border-racing-red rounded-r-2xl border border-y-white/20 border-r-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <h2 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-8 drop-shadow-md">赛事介绍 / Event Overview</h2>
              <p className="text-lg leading-relaxed text-[#f5f5f5] mb-8">
                {event.desc}
              </p>
              
              {/* @ts-ignore */}
              {event.details && (
                <div className="mt-12 space-y-12">
                  {/* @ts-ignore */}
                  {event.details.map((detail, idx) => (
                    <div key={idx}>
                       <h3 className="text-xl font-bold tracking-widest text-white mb-6 flex items-center drop-shadow-md">
                        <span className="w-8 h-[2px] bg-racing-red mr-4 shadow-[0_0_10px_rgba(225,29,72,0.5)]"></span>
                        {detail.title}
                      </h3>
                      <div className="space-y-6 text-white/80 leading-relaxed text-sm md:text-base">
                        {/* @ts-ignore */}
                        {detail.content.map((paragraph, pIdx) => (
                          typeof paragraph === 'string' && paragraph.startsWith('http') ? (
                            <img key={pIdx} src={paragraph} alt="" className="w-full h-auto rounded-lg object-cover shadow-2xl my-8 border border-white/20" />
                          ) : (
                            <p key={pIdx}>{paragraph}</p>
                          )
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-white/20 pt-8 mt-12">
                {/* @ts-ignore */}
                {event.link ? (
                  <a 
                    // @ts-ignore
                    href={event.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-racing-red/80 backdrop-blur-md border border-racing-red/50 shadow-[0_0_15px_rgba(225,29,72,0.3)] hover:bg-racing-red hover:shadow-[0_0_25px_rgba(225,29,72,0.5)] text-white px-8 py-4 text-sm font-black uppercase tracking-[0.2em] transition-all inline-block w-full sm:w-auto text-center rounded-lg"
                  >
                    了解更多详情 / Book Now
                  </a>
                ) : (
                  <button className="bg-racing-red/80 backdrop-blur-md border border-racing-red/50 shadow-[0_0_15px_rgba(225,29,72,0.3)] hover:bg-racing-red hover:shadow-[0_0_25px_rgba(225,29,72,0.5)] text-white px-8 py-4 text-sm font-black uppercase tracking-[0.2em] transition-all inline-block w-full sm:w-auto text-center rounded-lg">
                    了解更多详情 / Book Now
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
