import { data } from '../../data';
import { useState } from 'react';
import { Filter, Search } from 'lucide-react';

export function HallOfFameSection() {
  const [filter, setFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Flatten the lap times data for viewing, optionally filtered by category
  const categories = data.lapTimes.map(c => c.category);
  
  let filteredData = filter 
    ? data.lapTimes.find(c => c.category === filter)?.records.map(r => ({ ...r, category: filter })) || []
    : data.lapTimes.flatMap(c => c.records.map(r => ({ ...r, category: c.category })));

  if (searchQuery.trim()) {
    filteredData = filteredData.filter(row => 
      row.car.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // If showing all, sort by time ascending
  if (!filter) {
    filteredData.sort((a, b) => a.time.localeCompare(b.time));
  }

  return (
    <section id="fame" className="min-h-screen py-24 bg-transparent relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://nuerburgringbilder.shop/pictures/thumb/421-243401eca7350ec2bb4a5513d39083e6.jpg" 
          alt="Hall of Fame Background"
          className="w-full h-full object-cover opacity-30 fixed top-0 left-0 -z-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/80 to-deep-black/20 fixed top-0 left-0 -z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4 text-[#f5f5f5] drop-shadow-lg">圈速榜 <span className="text-white/60">Lap Times</span></h2>
          <p className="text-white/80 text-sm tracking-wide drop-shadow-md">各大汽车制造商将北环圈速作为高性能跑车试金石，不断刷新记录。</p>
        </div>

        <div className="mb-8 flex flex-col gap-4 border-b border-white/20 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center text-[10px] font-bold uppercase tracking-widest text-[#e11d48] whitespace-nowrap bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <Filter className="w-3 h-3 mr-2" />
              <span>Leaderboard / 圈速榜单</span>
            </div>
            <div className="relative w-full sm:w-72 flex-shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
              <input
                type="text"
                placeholder="搜索车型 (如: 保时捷)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 backdrop-blur-md border border-white/20 py-1.5 pl-9 pr-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-racing-red transition-colors rounded-lg shadow-inner"
              />
            </div>
          </div>
          <div className="flex space-x-4 overflow-x-auto pb-2 w-full scrollbar-hide">
            <button
              onClick={() => setFilter(null)}
              className={`py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors border-b-2 whitespace-nowrap drop-shadow-md ${
                filter === null
                  ? 'border-racing-red text-white'
                  : 'border-transparent text-white/60 hover:text-white'
              }`}
            >
              全部
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors border-b-2 whitespace-nowrap drop-shadow-md ${
                  filter === category
                    ? 'border-racing-red text-white'
                    : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden shadow-2xl grid grid-cols-1">
          {filteredData.map((row, idx) => (
             <div key={idx} className="flex flex-col md:flex-row items-start md:items-center justify-between p-5 bg-white/5 border-b border-l-4 border-l-white/20 hover:border-l-racing-red hover:bg-black/40 transition-all mb-1 backdrop-blur-sm">
                <div className="flex-1 mb-2 md:mb-0">
                   <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">{row.driver} | {row.date}</p>
                   {/* @ts-ignore */}
                   {row.videoUrl ? (
                     <a 
                       // @ts-ignore
                       href={row.videoUrl} 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       className="font-bold text-lg text-[#f5f5f5] mt-1 hover:text-racing-red transition-colors inline-block underline decoration-racing-red/30 underline-offset-4 cursor-pointer"
                     >
                       {row.car}
                     </a>
                   ) : (
                     <p className="font-bold text-lg text-[#f5f5f5] mt-1">{row.car}</p>
                   )}
                   {('category' in row) && (
                     <span className="inline-block mt-2 px-2 py-0.5 border border-white/20 text-[10px] text-white/60 font-bold uppercase tracking-widest">
                       {row.category}
                     </span>
                   )}
                </div>
                <div className="md:w-64 md:text-right">
                   <p className="text-3xl font-mono font-black italic text-[#e11d48]">
                     {row.time}
                   </p>
                </div>
             </div>
          ))}
          {filteredData.length === 0 && (
             <div className="p-8 text-center text-white/40 text-xs font-bold uppercase tracking-widest bg-white/5">
                暂无该分类下的记录
             </div>
          )}
        </div>
      </div>
    </section>
  );
}
