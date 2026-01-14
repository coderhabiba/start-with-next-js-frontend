'use client';
import Link from 'next/link';
import { deleteCookie, getCookie } from 'cookies-next';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Sparkles, Package, LogOut, Home, Plus, Menu, X } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const auth = getCookie('user_auth');
    setIsLoggedIn(!!auth);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    deleteCookie('user_auth');
    setIsLoggedIn(false);
    router.push('/');
    router.refresh();
  };

  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Explore Items', path: '/items', icon: <Package size={18} /> },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        scrolled || isMobileMenuOpen
          ? 'bg-emerald-950/95 backdrop-blur-lg border-b border-amber-500/20 py-3 shadow-2xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group relative z-[110]"
        >
          <div className="relative p-1">
            <Sparkles size={28} className="text-amber-400 animate-pulse" />
          </div>
          <span className="text-xl md:text-2xl font-serif font-bold tracking-widest text-white">
            EMERALD<span className="text-amber-500">.</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(item => (
            <Link
              key={item.name}
              href={item.path}
              className={`text-sm font-medium tracking-wide flex items-center gap-2 transition-all duration-300 ${
                isActive(item.path)
                  ? 'text-amber-400 border-b-2 border-amber-400 pb-1'
                  : 'text-emerald-100 hover:text-amber-200'
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* User Actions */}
          <div className="flex items-center gap-6 ml-4">
            {isLoggedIn ? (
              <>
                <Link
                  href="/add-item"
                  className="group relative flex items-center gap-2 px-5 py-2 bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold rounded-sm transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                >
                  <Plus
                    size={18}
                    className="group-hover:rotate-90 transition-transform duration-300"
                  />
                  New Arrival
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-200 hover:text-red-400 transition-colors"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="relative px-8 py-2.5 overflow-hidden font-bold border border-amber-500/50 text-amber-500 rounded-sm group hover:text-emerald-950 transition-all duration-300"
              >
                <span className="absolute inset-0 w-0 h-full bg-amber-500 transition-all duration-300 ease-out group-hover:w-full -z-10"></span>
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden text-amber-400 z-[110] p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 h-screen w-full bg-emerald-950 flex flex-col items-center justify-center transition-all duration-500 z-[100] md:hidden ${
            isMobileMenuOpen
              ? 'translate-x-0 opacity-100'
              : 'translate-x-full opacity-0'
          }`}
        >
          {/* Scrollable Container inside Overlay */}
          <div className="flex flex-col items-center gap-8 w-full px-10 py-20 overflow-y-auto max-h-full">
            {navLinks.map(item => (
              <Link
                key={item.name}
                href={item.path}
                className={`text-3xl font-serif tracking-[0.2em] transition-all uppercase ${
                  isActive(item.path)
                    ? 'text-amber-500'
                    : 'text-white hover:text-amber-200'
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div className="h-[1px] w-20 bg-amber-500/30 my-4"></div>

            {isLoggedIn ? (
              <div className="flex flex-col items-center gap-8 w-full">
                <Link
                  href="/add-item"
                  className="w-full max-w-[280px] text-center bg-amber-500 text-emerald-950 py-4 font-black uppercase tracking-widest rounded-sm shadow-xl active:scale-95 transition-transform"
                >
                  New Arrival
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 font-bold uppercase tracking-[0.2em] text-sm"
                >
                  <LogOut size={20} /> Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="w-full max-w-[280px] text-center border-2 border-amber-500 text-amber-500 py-4 font-black uppercase tracking-widest rounded-sm active:scale-95 transition-transform"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
