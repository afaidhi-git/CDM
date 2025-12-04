import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Showcase from './components/Showcase';
import AIAdvisor from './components/AIAdvisor';
import About from './components/About';
import { ArrowRight, Twitter, Linkedin, Instagram } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'about'>('home');

  return (
    <div className="min-h-screen bg-neo-bg text-neo-black font-sans selection:bg-neo-lime selection:text-black bg-grid bg-grid-pattern">
      <Navbar currentView={view} onNavigate={setView} />
      
      <main className="pt-24">
        {view === 'home' ? (
          <>
            <Hero />
            
            {/* Neo-Brutalist Marquee */}
            <div className="bg-neo-yellow border-y-4 border-black py-4 overflow-hidden relative z-20 transform -rotate-1 scale-105 my-12 shadow-neo">
              <div className="relative flex whitespace-nowrap overflow-hidden">
                <div className="animate-marquee flex gap-12 text-black font-display font-black text-4xl uppercase tracking-tighter items-center">
                  <span>Instructional Design</span>
                  <span className="text-2xl">●</span>
                  <span>Game Development</span>
                  <span className="text-2xl">●</span>
                  <span>Virtual Reality</span>
                  <span className="text-2xl">●</span>
                  <span>UI/UX Research</span>
                  <span className="text-2xl">●</span>
                  <span>Data Visualization</span>
                  <span className="text-2xl">●</span>
                  <span>Multimedia Management</span>
                  <span className="text-2xl">●</span>
                  <span>Instructional Design</span>
                  <span className="text-2xl">●</span>
                  <span>Game Development</span>
                  <span className="text-2xl">●</span>
                  <span>Virtual Reality</span>
                  <span className="text-2xl">●</span>
                  <span>UI/UX Research</span>
                  <span className="text-2xl">●</span>
                </div>
                 <div className="absolute top-0 animate-marquee2 flex gap-12 text-black font-display font-black text-4xl uppercase tracking-tighter items-center left-full pl-12">
                  <span>Instructional Design</span>
                  <span className="text-2xl">●</span>
                  <span>Game Development</span>
                  <span className="text-2xl">●</span>
                  <span>Virtual Reality</span>
                  <span className="text-2xl">●</span>
                  <span>UI/UX Research</span>
                  <span className="text-2xl">●</span>
                  <span>Data Visualization</span>
                  <span className="text-2xl">●</span>
                  <span>Multimedia Management</span>
                  <span className="text-2xl">●</span>
                </div>
              </div>
            </div>

            <Programs />
            <Showcase />
            <AIAdvisor />
          </>
        ) : (
          <About />
        )}
      </main>

      <footer className="bg-neo-black text-white border-t-4 border-black pt-20 pb-12 relative overflow-hidden">
        {/* Decorative Grid in Footer */}
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#ccff00 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-12">
            <div className="max-w-xl">
               <h2 className="text-6xl md:text-8xl font-display font-black mb-8 leading-[0.8] tracking-tighter">
                  BUILD<br/>
                  <span className="text-neo-lime">THE FUTURE.</span>
               </h2>
               <button className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold text-xl border-4 border-black shadow-neo hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all">
                  Apply for Intake <ArrowRight className="group-hover:translate-x-2 transition-transform" />
               </button>
            </div>
            
            <div className="flex gap-16 text-lg font-mono font-bold uppercase tracking-tight">
               <ul className="space-y-4">
                  <li><a href="#" className="hover:text-neo-lime underline decoration-2 underline-offset-4 decoration-neo-lime transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-neo-lime underline decoration-2 underline-offset-4 decoration-neo-lime transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-neo-lime underline decoration-2 underline-offset-4 decoration-neo-lime transition-colors">Twitter</a></li>
               </ul>
               <ul className="space-y-4">
                  <li><a href="#" className="hover:text-neo-lime underline decoration-2 underline-offset-4 decoration-neo-lime transition-colors">Admissions</a></li>
                  <li><a href="#" className="hover:text-neo-lime underline decoration-2 underline-offset-4 decoration-neo-lime transition-colors">Showcase</a></li>
                  <li><a href="#" className="hover:text-neo-lime underline decoration-2 underline-offset-4 decoration-neo-lime transition-colors">Portal</a></li>
               </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center border-t-2 border-white/20 pt-8 font-mono text-sm">
             <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} CDM OUM. ALL RIGHTS RESERVED.</p>
             <p className="bg-neo-lime text-black px-2 py-1 font-bold">DESIGNED FOR IMPACT</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;