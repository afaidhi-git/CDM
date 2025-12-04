import React from 'react';
import { ArrowDown, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center pt-20 px-4 md:px-12 overflow-hidden">
      
      <div className="max-w-7xl w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Typography Section */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-block bg-black text-white px-4 py-2 font-mono font-bold text-sm uppercase w-fit transform -rotate-2 border-2 border-white shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]">
            Est. 2024 • Centre for Digital Media
          </div>
          
          <h1 className="text-7xl md:text-9xl font-display font-black leading-[0.85] tracking-tighter text-black mix-blend-hard-light">
            DIGITAL<br />
            <span className="bg-neo-lime px-2 border-4 border-black shadow-neo inline-block transform rotate-1">MEDIA</span><br />
            CENTRE
          </h1>

          <p className="text-xl md:text-2xl font-mono font-bold bg-white border-2 border-black p-6 shadow-neo max-w-xl mt-4">
            We don't just teach technology. We engineer the creative leaders who will define the next era.
          </p>
          
          <div className="flex flex-wrap gap-6 mt-4">
            <button className="px-8 py-4 bg-neo-blue border-4 border-black text-white font-bold text-lg shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
              Explore Programs
            </button>
            <button className="group flex items-center justify-center px-8 py-4 bg-white border-4 border-black text-black font-bold text-lg shadow-neo hover:bg-neo-pink hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
              <Play className="fill-black mr-2 w-5 h-5" />
              Watch Reel
            </button>
          </div>
        </div>

        {/* Brutalist Window Video */}
        <div className="lg:col-span-5 relative">
           <div className="relative bg-black border-4 border-black shadow-neo-lg rounded-none overflow-hidden aspect-[4/5] transform rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* Window Header */}
              <div className="bg-white border-b-4 border-black p-3 flex items-center justify-between">
                 <div className="flex gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-black bg-neo-pink"></div>
                    <div className="w-4 h-4 rounded-full border-2 border-black bg-neo-yellow"></div>
                    <div className="w-4 h-4 rounded-full border-2 border-black bg-neo-lime"></div>
                 </div>
                 <div className="font-mono font-bold text-xs">CDM_PROMO.mp4</div>
                 <div className="w-6 h-6 border-2 border-black flex items-center justify-center font-bold text-xs bg-gray-200">X</div>
              </div>
              
              {/* Video Content */}
              <div className="relative h-full w-full bg-gray-900 group">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                >
                  <source 
                    src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4" 
                    type="video/mp4" 
                  />
                </video>
                <div className="absolute inset-0 bg-neo-lime/20 mix-blend-multiply pointer-events-none"></div>
              </div>
           </div>
        </div>

      </div>

      <div className="absolute bottom-10 left-10 hidden md:block animate-bounce">
         <ArrowDown size={40} strokeWidth={3} className="text-black" />
      </div>
    </div>
  );
};

export default Hero;