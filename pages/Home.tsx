
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  const featured = PRODUCTS[0];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] bg-black text-white flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Basketball training" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          {/* LED Scoreboard Style Text - Red Pulse Version */}
          <div className="mb-10 inline-block">
            <span className="inline-block py-2 px-6 border border-accent/20 text-accent text-[10px] md:text-xs font-display font-bold uppercase tracking-[0.5em] animate-led-pulse bg-black/60 rounded-sm shadow-[inset_0_0_10px_rgba(239,68,68,0.1)] ring-1 ring-accent/10">
              MEJORÁ TU JUEGO
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 tracking-tighter uppercase drop-shadow-2xl leading-[0.9]">
            ENTRENÁ MEJOR.<br />
            <span className="text-accent">JUGÁ MEJOR.</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Diseñamos herramientas de entrenamiento real para jugadores y entrenadores que creen en la repetición y la constancia como base de la mejora.<br />
            <span className="font-medium text-white mt-2 block italic">Esto recién empieza.</span>
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            {/* Botón Inactivo: Ejercicios */}
            <div className="bg-white text-black/50 px-10 py-3 font-display font-bold uppercase tracking-widest text-sm shadow-xl flex flex-col items-center cursor-not-allowed">
              <span className="line-through">EJERCICIOS / DRILLS</span>
              <span className="text-[9px] tracking-[0.2em] mt-1 normal-case font-body text-accent">Próximamente</span>
            </div>
            {/* Botón Activo: Tienda */}
            <Link 
              to="/tienda" 
              className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 font-display font-bold uppercase tracking-widest text-sm transition-colors"
            >
              VER PRODUCTOS
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Block */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 tracking-tight text-black">
            EQUIPAMIENTO PARA <span className="text-accent">ÉLITE</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: 'fitness_center', title: 'ALTO IMPACTO', desc: 'Materiales testeados para resistir el entrenamiento más intenso.' },
              { icon: 'visibility', title: 'ENFOQUE VISUAL', desc: 'Diseñado para entrenar la visión periférica y simular una mano defensiva constante en el campo visual.' },
              { icon: 'verified', title: 'INNOVACIÓN DE ENTRENAMIENTO', desc: 'Herramientas creadas para llevar el entrenamiento a situaciones reales de juego.' },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center text-accent mb-6 shadow-lg">
                  <span className="material-icons text-3xl">{feature.icon}</span>
                </div>
                <h3 className="font-display font-bold text-xl mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product Block */}
      <section className="bg-surface py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-accent/20 rounded-xl blur-2xl group-hover:bg-accent/30 transition-all duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800" 
                alt="FAES BASKETBALL – MÁSCARA DE DEFENSA VISUAL" 
                className="relative z-10 w-full h-[500px] object-cover rounded-xl shadow-2xl transition-all duration-700"
              />
              <div className="absolute top-4 left-4 z-20 bg-accent text-white px-4 py-2 font-display font-bold text-sm transform -rotate-2 shadow-lg">
                DESTACADO
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">PRODUCTO DESTACADO</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-6 tracking-tighter leading-tight uppercase">
                FAES BASKETBALL – MÁSCARA DE DEFENSA VISUAL
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Herramienta de entrenamiento visual diseñada para simular una mano defensiva constante frente al jugador. Entrená la visión periférica, la toma de decisiones y el control bajo presión real.
              </p>
              
              <ul className="mb-10 space-y-3">
                <li className="flex items-start text-sm text-gray-600">
                  <span className="material-icons text-accent text-sm mr-3 mt-0.5">verified</span>
                  Simulación visual de mano defensiva real
                </li>
                <li className="flex items-start text-sm text-gray-600">
                  <span className="material-icons text-accent text-sm mr-3 mt-0.5">verified</span>
                  Entrenamiento de visión periférica y foco
                </li>
                <li className="flex items-start text-sm text-gray-600">
                  <span className="material-icons text-accent text-sm mr-3 mt-0.5">verified</span>
                  Genera incomodidad visual constante
                </li>
                <li className="flex items-start text-sm text-gray-600">
                  <span className="material-icons text-accent text-sm mr-3 mt-0.5">verified</span>
                  Ideal para trabajo técnico individual y entrenadores
                </li>
              </ul>

              <div className="flex items-center gap-6 mb-10">
                <span className="text-4xl font-display font-bold text-black tracking-tight">ARS 59.000</span>
              </div>
              
              <Link 
                to={`/tienda/${featured.id}`} 
                className="inline-block bg-black text-white hover:bg-gray-900 px-12 py-5 font-display font-bold uppercase tracking-widest text-sm transition-all shadow-xl hover:-translate-y-1"
              >
                COMPRAR AHORA
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
