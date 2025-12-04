import React, { useEffect } from 'react';
import { FACULTY } from '../constants';
import { Award, Users, Globe, Zap } from 'lucide-react';

const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-neo-bg text-black min-h-screen">
      {/* Manifesto Section */}
      <section className="relative px-6 lg:px-12 py-20 border-b-4 border-black bg-white">
         <div className="max-w-7xl mx-auto">
            <span className="bg-neo-pink border-2 border-black px-3 py-1 font-mono font-bold text-sm uppercase mb-8 inline-block shadow-neo-sm">
               /// Our Philosophy
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] tracking-tighter mb-12">
               WE ENGINEER <br/>
               THE <span className="bg-neo-lime px-2 border-4 border-black shadow-neo inline-block transform -rotate-1">UNIMAGINABLE.</span>
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
               <div className="text-xl md:text-2xl font-mono font-medium leading-relaxed border-l-8 border-black pl-8">
                  <p className="mb-8">
                     The Centre for Digital Media (CDM) at OUM stands at the intersection of artistic expression and technological precision. We are not just an academic department; we are a laboratory for the future.
                  </p>
                  <p>
                     Founded on the belief that digital literacy is the new literacy, we empower the next generation of creators to build worlds that don't exist yet.
                  </p>
               </div>
               <div className="flex flex-col justify-end">
                   <div className="h-4 w-full bg-black mb-8 pattern-diagonal-lines"></div>
                   <p className="font-display text-4xl font-black uppercase bg-neo-yellow border-4 border-black p-6 shadow-neo">
                      "Technology is merely the brush. <br/> Your mind is the canvas."
                   </p>
               </div>
            </div>
         </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-neo-blue border-b-4 border-black">
         <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               <div className="bg-white border-4 border-black p-6 shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                  <Globe className="text-black w-10 h-10 mb-4" strokeWidth={2.5} />
                  <h3 className="text-6xl font-display font-black">45+</h3>
                  <p className="font-mono font-bold text-sm uppercase text-gray-500">Global Partners</p>
               </div>
               <div className="bg-white border-4 border-black p-6 shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                  <Users className="text-black w-10 h-10 mb-4" strokeWidth={2.5} />
                  <h3 className="text-6xl font-display font-black">2k+</h3>
                  <p className="font-mono font-bold text-sm uppercase text-gray-500">Alumni Network</p>
               </div>
               <div className="bg-white border-4 border-black p-6 shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                  <Award className="text-black w-10 h-10 mb-4" strokeWidth={2.5} />
                  <h3 className="text-6xl font-display font-black">120</h3>
                  <p className="font-mono font-bold text-sm uppercase text-gray-500">Industry Awards</p>
               </div>
               <div className="bg-white border-4 border-black p-6 shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                  <Zap className="text-black w-10 h-10 mb-4" strokeWidth={2.5} />
                  <h3 className="text-6xl font-display font-black">98%</h3>
                  <p className="font-mono font-bold text-sm uppercase text-gray-500">Employment Rate</p>
               </div>
            </div>
         </div>
      </section>

      {/* Leadership Section */}
      <section className="py-32 bg-neo-bg">
         <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-20 flex flex-col md:flex-row gap-8 items-end">
               <h2 className="text-5xl md:text-7xl font-display font-black bg-white border-4 border-black px-4 py-2 shadow-neo">THE ARCHITECTS</h2>
               <p className="font-mono font-bold max-w-lg text-lg mb-4">Meet the visionaries guiding the next wave of digital innovation.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {FACULTY.map((member, idx) => (
                  <div key={member.id} className="group relative bg-white border-4 border-black p-4 shadow-neo hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all">
                     <div className="aspect-[4/5] overflow-hidden border-2 border-black mb-6 bg-gray-200">
                        <img 
                           src={member.image} 
                           alt={member.name}
                           className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-300" 
                        />
                     </div>
                     <h3 className="text-2xl font-display font-black mb-1 uppercase">{member.name}</h3>
                     <p className={`font-mono font-bold text-xs uppercase tracking-widest mb-3 px-2 py-1 w-fit border border-black ${['bg-neo-lime', 'bg-neo-pink', 'bg-neo-yellow', 'bg-neo-blue'][idx % 4]}`}>
                        {member.role}
                     </p>
                     <p className="text-gray-600 text-sm leading-relaxed font-medium">{member.bio}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Contact Section */}
      <section className="bg-neo-lime border-t-4 border-black py-24 pattern-dots">
         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <h2 
               className="text-6xl md:text-9xl font-display font-black tracking-tighter mb-8 text-white"
               style={{ WebkitTextStroke: '3px black' }}
            >
               JOIN THE MOVEMENT
            </h2>
            <p className="text-xl md:text-3xl max-w-3xl mx-auto mb-12 font-bold font-mono bg-white border-4 border-black p-4 shadow-neo">
               Applications for the upcoming semester are closing soon. Secure your place in the future.
            </p>
            <button className="bg-black text-white px-12 py-6 font-display font-black text-2xl uppercase border-4 border-transparent hover:bg-white hover:text-black hover:border-black hover:shadow-neo transition-all transform hover:-rotate-1">
               Start Your Application
            </button>
         </div>
      </section>
    </div>
  );
};

export default About;