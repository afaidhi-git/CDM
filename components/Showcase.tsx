import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { ArrowRight, X, Maximize2 } from 'lucide-react';
import { Project } from '../types';

const Showcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="showcase" className="relative pt-24 pb-12 bg-neo-lime border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
         <div>
            <div className="bg-black text-white px-4 py-1 inline-block font-mono font-bold mb-4 transform rotate-1 shadow-neo-sm">
                STUDENT_WORK_2024
            </div>
            <h2 className="text-5xl md:text-7xl font-display font-black text-black">
                SELECTED <span className="underline decoration-4 decoration-white underline-offset-4">WORKS</span>
            </h2>
         </div>
         <div className="md:text-right">
             <p className="font-mono font-bold text-black border-2 border-black bg-white p-3 shadow-neo-sm">Curated from the class of '23</p>
         </div>
      </div>

      {/* Brutalist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t-4 border-black bg-black gap-[4px]">
        {PROJECTS.map((project, index) => (
          <div 
            key={project.id} 
            onClick={() => setSelectedProject(project)}
            className={`group relative bg-white cursor-pointer overflow-hidden aspect-[4/5] ${index === 0 ? 'lg:col-span-2 lg:aspect-[16/9]' : ''}`}
          >
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 grayscale group-hover:grayscale-0 group-hover:scale-105"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-neo-blue/80 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
               <div className="bg-white border-4 border-black p-6 shadow-neo transform rotate-2">
                   <h3 className="font-display font-black text-2xl uppercase">{project.title}</h3>
                   <div className="flex items-center gap-2 mt-2 font-mono text-sm font-bold">
                      <Maximize2 size={16} /> CLICK TO EXPAND
                   </div>
               </div>
            </div>

            <div className="absolute bottom-0 left-0 bg-white border-t-4 border-r-4 border-black p-3 z-10">
                <span className="font-mono font-bold text-xs uppercase">{project.category}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-16">
          <a href="#" className="inline-flex items-center gap-2 bg-black text-white border-4 border-transparent px-8 py-4 font-bold text-lg hover:bg-white hover:text-black hover:border-black hover:shadow-neo transition-all">
            View All Projects <ArrowRight size={20} strokeWidth={3} />
          </a>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8">
          <div 
            className="absolute inset-0 bg-neo-yellow/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          ></div>
          
          <div className="relative bg-white w-full max-w-6xl max-h-[90vh] flex flex-col md:flex-row shadow-neo-lg border-4 border-black overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 bg-neo-pink border-2 border-black text-black p-2 hover:bg-black hover:text-white transition-colors shadow-neo-sm"
            >
              <X size={24} strokeWidth={3} />
            </button>

            <div className="md:w-3/5 h-[40vh] md:h-auto border-b-4 md:border-b-0 md:border-r-4 border-black relative">
              <img 
                src={selectedProject.imageUrl} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover grayscale contrast-125"
              />
               <div className="absolute bottom-4 left-4 bg-neo-lime border-2 border-black px-3 py-1 font-mono font-bold text-xs shadow-neo-sm">
                  IMG_SRC: {selectedProject.id}
               </div>
            </div>

            <div className="md:w-2/5 p-8 md:p-12 overflow-y-auto bg-white flex flex-col justify-center">
              <span className="inline-block bg-black text-white px-2 py-1 font-mono text-xs font-bold mb-6 w-fit">
                 /// CATEGORY: {selectedProject.category}
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-black text-black mb-4 leading-none uppercase">
                {selectedProject.title}
              </h2>
              <p className="text-xl font-mono font-bold text-gray-500 mb-8">
                Created by <span className="text-black underline decoration-2">{selectedProject.student}</span>
              </p>

              <div className="prose prose-lg text-black font-sans font-medium mb-10 leading-relaxed border-l-4 border-neo-blue pl-4">
                <p>{selectedProject.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t-4 border-black pt-8">
                <div className="bg-gray-100 p-4 border-2 border-black">
                   <h4 className="font-black text-xs uppercase mb-1">Timeline</h4>
                   <p className="font-mono text-sm">12 Weeks</p>
                </div>
                <div className="bg-gray-100 p-4 border-2 border-black">
                   <h4 className="font-black text-xs uppercase mb-1">Role</h4>
                   <p className="font-mono text-sm">Lead Designer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Showcase;