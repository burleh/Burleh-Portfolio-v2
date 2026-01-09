
import React, { useState, useEffect, useRef } from 'react';

// --- CUSTOM CURSOR ---
const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(!!(target.closest('a') || target.closest('button') || target.closest('input')));
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);
  return (
    <div 
      className={`custom-cursor flex items-center justify-center transition-transform duration-300 hidden md:flex ${isHovering ? 'scale-[2.5] bg-white mix-blend-difference border-none' : 'scale-100'}`}
      style={{ left: `${position.x}px`, top: `${position.y}px`, transform: `translate(-50%, -50%) ${isHovering ? 'scale(2.5)' : 'scale(1)'}` }}
    />
  );
};

// --- NAVIGATION ---
const Navigation: React.FC<{ activeSection: string }> = ({ activeSection }) => {
  const handleScroll = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-8 py-6 flex justify-between items-center pointer-events-none">
      <div className="pointer-events-auto">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xl font-light tracking-tighter">
          BURLEH <span className="text-gray-400">LEONARD</span>
        </button>
      </div>
      <div className="hidden md:flex items-center gap-12 font-mono text-[10px] uppercase tracking-widest pointer-events-auto">
        {['Intro', 'Vision', 'Work', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => handleScroll(e, item.toLowerCase())}
            className={`transition-colors duration-500 hover:text-gray-400 ${activeSection === item ? 'text-gray-800' : 'text-gray-300'}`}>
            {item}
          </a>
        ))}
      </div>
      <div className="pointer-events-auto font-mono text-[10px] uppercase tracking-widest text-gray-400">
        Status: <span className="text-green-500">Available</span>
      </div>
    </nav>
  );
};

// --- HERO ---
const Hero: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const opacity = Math.max(0, 1 - scrollY / 500);
  return (
    <div className="h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[#f6f8fa]">
      <div className="z-10 text-center px-4" style={{ opacity }}>
        <h1 className="text-sm font-mono uppercase tracking-[0.4em] mb-8 text-gray-400">Metasphere Landscape Photographer</h1>
        <div className="text-6xl md:text-[10rem] font-light leading-none tracking-tighter">
          <span className="block">SCULPTING</span>
          <span className="block italic text-gray-300">WITH LIGHT</span>
        </div>
        <p className="mt-12 max-w-md mx-auto text-lg text-gray-500 font-light leading-relaxed">
          Burleh Leonard documents the architecture and atmosphere of Second Life's most visionary regions.
        </p>
      </div>
    </div>
  );
};

// --- BIO ---
const Bio: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-white px-8 py-32">
    <div className="max-w-4xl w-full">
      <h2 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-12">01 — The Vision</h2>
      <p className="text-3xl md:text-5xl font-light leading-tight tracking-tight text-gray-800">
        Burleh Leonard is the <span className="text-gray-400">visual architect</span> of Second Life's digital stories. Finding the <span className="text-gray-400">soul in the code</span>.
      </p>
    </div>
  </div>
);

// --- GALLERY ---
const IMAGES = [
  { id: 1, title: 'Orcinus Isle', category: 'Landscape', url: 'https://live.staticflickr.com/65535/53097671689_90c748c48d_b.jpg' },
  { id: 2, title: 'Nordshore', category: 'Landscape', url: 'https://live.staticflickr.com/65535/52911876771_0718a82f53_b.jpg' },
  { id: 3, title: 'Serenity Oileáin', category: 'Landscape', url: 'https://live.staticflickr.com/65535/53153485930_e07a9e685d_b.jpg' },
  { id: 4, title: 'Endless Birdlings Flat', category: 'Landscape', url: 'https://live.staticflickr.com/65535/52812586446_a0fa426bba_b.jpg' },
];

const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<typeof IMAGES[0] | null>(null);
  return (
    <div className="bg-[#1e272d] text-white py-32 px-4 md:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4">02 — Selected Works</h2>
        <div className="text-5xl md:text-7xl font-light tracking-tighter uppercase">Portfolio</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {IMAGES.map(img => (
          <div key={img.id} className="group cursor-none" onClick={() => setSelectedImg(img)}>
            <div className="aspect-[16/10] overflow-hidden rounded-sm relative">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-4 flex justify-between items-center border-b border-white/10 pb-4">
              <h3 className="text-xl font-light">{img.title}</h3>
              <span className="text-[10px] font-mono text-gray-500 uppercase">{img.category}</span>
            </div>
          </div>
        ))}
      </div>
      {selectedImg && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg.url} className="max-w-[90vw] max-h-[80vh] object-contain" />
        </div>
      )}
    </div>
  );
};

// --- CONTACT ---
const Contact: React.FC = () => (
  <div className="bg-[#f6f8fa] min-h-screen py-32 px-8 flex flex-col items-center justify-center">
    <div className="max-w-2xl w-full text-center">
      <h2 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-6">03 — Contact</h2>
      <div className="text-5xl md:text-7xl font-light tracking-tighter mb-8 uppercase">Let's Connect</div>
      <a href="https://www.flickr.com/photos/124293992@N06/" target="_blank" className="text-xl font-light hover:text-gray-400 underline transition-colors">
        Flickr Mail
      </a>
    </div>
  </div>
);

// --- MAIN APP ---
const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('Intro');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      ['intro', 'vision', 'work', 'contact'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(id.charAt(0).toUpperCase() + id.slice(1));
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <Navigation activeSection={activeSection} />
      <main>
        <section id="intro"><Hero scrollY={scrollY} /></section>
        <section id="vision"><Bio /></section>
        <section id="work"><Gallery /></section>
        <section id="contact"><Contact /></section>
      </main>
      <footer className="p-8 border-t border-gray-200 bg-white flex justify-between items-center">
        <div className="text-4xl font-light tracking-tighter">BURLEH</div>
        <div className="font-mono text-[8px] uppercase text-gray-400">© 2024 Burleh Leonard</div>
      </footer>
    </div>
  );
};

export default App;
