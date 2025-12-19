
import React from 'react';
import { EXERCISES } from '../constants';

const Exercises: React.FC = () => {
  return (
    <div className="bg-black text-white py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16 relative py-12">
          <div className="absolute inset-0 opacity-10 flex items-center justify-center select-none pointer-events-none">
            <span className="font-display font-bold text-[15vw] tracking-tighter uppercase leading-none">FAES TRAINING</span>
          </div>
          <span className="inline-block py-1 px-3 rounded border border-accent text-accent text-xs font-bold uppercase tracking-widest mb-4">Pro Library</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-4 tracking-tighter uppercase relative z-10">
            ENTRENA COMO UN <span className="text-accent">PROFESIONAL</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto relative z-10 font-light">
            Rutinas diseñadas para optimizar el uso de tus productos Faes y mejorar tu capacidad de anotación bajo presión.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXERCISES.map((exercise) => (
            <div key={exercise.id} className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl hover:border-accent transition-all duration-300">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={exercise.image} 
                  alt={exercise.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-xl">
                      <span className="material-icons text-white text-3xl">play_arrow</span>
                   </div>
                </div>
                <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                  {exercise.difficulty}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-accent font-bold text-[10px] uppercase tracking-widest">{exercise.category}</span>
                  <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest flex items-center">
                    <span className="material-icons text-xs mr-1">timer</span> {exercise.duration}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-3 tracking-wide">{exercise.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light">
                  {exercise.description}
                </p>
                <button className="w-full py-3 bg-white text-black font-display font-bold text-xs uppercase tracking-widest hover:bg-accent hover:text-white transition-all">
                  VER TUTORIAL COMPLETO
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pro Tip Highlight */}
        <div className="mt-24 bg-gradient-to-r from-gray-900 to-black p-8 md:p-16 rounded-2xl border border-gray-800 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1544919982-b61976f0ba43?q=80&w=400" 
                alt="Head Coach" 
                className="w-48 h-48 md:w-full md:h-auto object-cover rounded-full md:rounded-xl grayscale border-4 border-accent shadow-xl"
              />
            </div>
            <div className="md:w-2/3">
              <span className="bg-accent text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">Pro Tip de Coach</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 uppercase tracking-tight">"Enfócate en el aro, no en la mano."</h2>
              <p className="text-gray-400 text-xl italic mb-8 font-light">
                "El mayor error es intentar mirar a través de la interferencia. Debes entrenar tu cerebro para ignorar el ruido periférico. El Stick de Faes es la única herramienta que replica esto de forma constante."
              </p>
              <div>
                <h4 className="font-display font-bold text-lg text-white">MARCELO ENTRENADOR</h4>
                <p className="text-accent text-sm font-bold uppercase tracking-widest">Head of Training - Faes Basketball</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exercises;
