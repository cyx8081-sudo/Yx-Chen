import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { HomeSection } from './components/sections/Home';
import { TrackSection } from './components/sections/Track';
import { HistorySection } from './components/sections/History';
import { EventsSection } from './components/sections/Events';
import { HallOfFameSection } from './components/sections/HallOfFame';
import { CornerDetail } from './components/sections/CornerDetail';
import { EventDetail } from './components/sections/EventDetail';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="bg-deep-black min-h-screen text-[#f5f5f5] selection:bg-racing-red selection:text-white font-sans overflow-x-hidden flex flex-col">
        
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navigation />
          
          <main className="flex-grow pt-16">
            <Routes>
              <Route path="/" element={<HomeSection />} />
              <Route path="/track" element={<TrackSection />} />
              <Route path="/corner/:id" element={<CornerDetail />} />
              <Route path="/history" element={<HistorySection />} />
              <Route path="/events" element={<EventsSection />} />
              <Route path="/event/:id" element={<EventDetail />} />
              <Route path="/fame" element={<HallOfFameSection />} />
            </Routes>
          </main>

          <footer className="bg-black/40 backdrop-blur-xl border-t border-white/20 px-8 py-12 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-12 text-[#f5f5f5] mt-auto">
            <div className="flex-1 flex justify-between gap-8 flex-wrap">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold tracking-widest text-racing-red mb-1">Total Length</span>
                <span className="text-3xl font-mono italic font-black text-white/90">20.832 <span className="text-xs italic font-normal text-white/60">KM</span></span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/60 mb-1">Corner Count</span>
                <span className="text-3xl font-mono italic font-black text-white/90">73 <span className="text-xs italic font-normal text-white/60">TURNS</span></span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/60 mb-1">Elevation Drop</span>
                <span className="text-3xl font-mono italic font-black text-white/90">300 <span className="text-xs italic font-normal text-white/60">METERS</span></span>
              </div>
              <div className="flex flex-col hidden sm:flex">
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/60 mb-1">Est. 1927</span>
                <span className="text-3xl font-mono italic font-black text-white/90">97 <span className="text-xs italic font-normal text-white/60">YEARS</span></span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}
