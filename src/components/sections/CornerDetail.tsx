import { useParams, Link } from 'react-router-dom';
import { data } from '../../data';
import { ChevronLeft, AlertTriangle } from 'lucide-react';

export function CornerDetail() {
  const { id } = useParams();
  const corner = data.track.nordschleife.corners.find(c => c.id === id);

  if (!corner) {
    return (
      <section className="min-h-screen py-24 bg-deep-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl text-white font-bold mb-4">Corner Not Found</h2>
          <Link to="/track" className="text-racing-red hover:text-white transition-colors uppercase tracking-widest text-sm font-bold">
            Back to Track
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-64px)] bg-transparent relative z-10 pt-12 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-12">
          <Link to="/track" className="inline-flex items-center text-white/60 hover:text-white bg-black/40 backdrop-blur-md px-4 py-2 border border-white/20 rounded-full transition-colors text-xs uppercase tracking-widest font-bold shadow-lg">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Track
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="w-full">
            <img 
              src={corner.img} 
              alt={corner.name}
              className="w-full h-auto aspect-video object-cover border border-white/20 rounded-xl shadow-2xl opacity-80 hover:opacity-100 transition-all duration-700 block bg-black/40 backdrop-blur-md hover:scale-[1.02]"
            />
          </div>

          <div className="bg-black/40 backdrop-blur-md p-8 rounded-r-2xl border-l-4 border-l-nurburg-green shadow-2xl border border-white/20">
            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-[#f5f5f5] mb-6 drop-shadow-2xl">
              {corner.name}
            </h1>
            
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20 shadow-inner mb-8 w-fit">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-racing-red drop-shadow-md">
                Danger Level:
              </span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <AlertTriangle key={i} className={`w-3.5 h-3.5 drop-shadow-md ${i < corner.danger ? 'text-racing-red' : 'text-white/20'}`} />
                ))}
              </div>
            </div>
            
            <p className="text-white/80 text-sm leading-relaxed tracking-wide">
              {corner.desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
