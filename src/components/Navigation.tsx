import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const navItems = [
  { id: '/', label: '首页 HOME' },
  { id: '/track', label: '赛道探秘 TRACK' },
  { id: '/history', label: '传奇岁月 HISTORY' },
  { id: '/events', label: '烽火连天 EVENTS' },
  { id: '/fame', label: '圈速榜 LAP TIMES' }
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/40 backdrop-blur-xl border-b border-white/20 shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer">
            <div className="w-8 h-8 bg-racing-red rotate-45 flex items-center justify-center mr-3">
              <span className="text-xs font-black -rotate-45 text-white">N</span>
            </div>
            <span className="font-sans font-black text-xl tracking-tighter uppercase text-white">NÜRBURGRING</span>
            <span className="ml-2 text-racing-red font-black text-xl tracking-tighter">CN</span>
          </Link>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map(item => (
                <NavLink
                  key={item.id}
                  to={item.id}
                  end={item.id === '/'}
                  className={({ isActive }) =>
                    `text-xs font-bold uppercase tracking-widest transition-colors pb-1 ${isActive ? 'text-white border-b-2 border-racing-red' : 'text-white/70 hover:text-white'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/10 focus:outline-none">
              {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black/60 backdrop-blur-xl border-b border-white/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map(item => (
              <NavLink
                key={item.id}
                to={item.id}
                end={item.id === '/'}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium w-full text-left ${isActive ? 'text-racing-red bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
