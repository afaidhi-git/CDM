import React from 'react';
import { COURSES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Programs: React.FC = () => {
  return (
    <section id="programs" className="py-24 relative border-t-4 border-black bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <div className="bg-neo-yellow border-2 border-black px-3 py-1 inline-block font-mono font-bold mb-4 shadow-neo-sm transform -rotate-1">
              ACADEMIC_TRACKS_V2.0
            </div>
            <h2 className="text-6xl md:text-8xl font-display font-black text-black leading-none">
              OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-neo-blue to-neo-pink">DISCIPLINES</span>
            </h2>
          </div>
          <div className="hidden md:block">
            <span className="text-9xl font-display font-black text-gray-100 select-none absolute right-12 top-12 -z-10">
              01
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COURSES.map((course, index) => (
            <div 
              key={course.id} 
              className="group relative bg-white border-4 border-black p-8 flex flex-col justify-between h-[450px] shadow-neo transition-all duration-300 hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px]"
            >
              {/* Background Accent */}
              <div className={`absolute top-0 left-0 w-full h-2 border-b-4 border-black ${['bg-neo-lime', 'bg-neo-pink', 'bg-neo-blue', 'bg-neo-yellow'][index % 4]}`}></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs font-mono font-bold bg-black text-white px-3 py-1 uppercase border-2 border-transparent group-hover:bg-transparent group-hover:text-black group-hover:border-black transition-colors">
                    {course.level}
                  </span>
                  <span className="text-5xl font-display font-black text-gray-200 group-hover:text-black transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-4xl font-display font-black text-black mb-4 leading-tight">
                  {course.title}
                </h3>
                <p className="text-gray-600 font-medium font-mono text-sm leading-relaxed mb-6 border-l-4 border-gray-200 pl-4 group-hover:border-black transition-colors">
                  {course.description}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-2 mb-4">
                  {course.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold border border-black px-2 py-1 bg-gray-100">#{tag}</span>
                  ))}
              </div>
              
              <button className="w-full bg-black text-white font-bold py-3 uppercase flex items-center justify-center gap-2 group-hover:bg-neo-lime group-hover:text-black transition-colors border-2 border-transparent group-hover:border-black">
                View Curriculum <ArrowUpRight size={18} strokeWidth={3} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;