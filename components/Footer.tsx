
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-gray-800 pb-12">
          {/* Brand Info */}
          <div className="col-span-1">
            <Link to="/" className="flex flex-col items-start mb-6">
              <span className="font-display font-bold text-4xl tracking-tighter leading-none">FAES</span>
              <span className="text-[0.7rem] uppercase tracking-widest text-accent font-bold">Basketball</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Equipamiento de entrenamiento de baloncesto profesional diseñado y fabricado en Argentina. Elevamos tu juego a estándares de élite.
            </p>
          </div>

          {/* Marketing CTA: App Coming Soon */}
          <div className="col-span-1 md:col-span-2 bg-gray-900 p-6 rounded-lg border border-gray-800">
            <h4 className="font-display text-xl font-bold mb-2 uppercase tracking-wide text-white">App Faes Basketball <span className="text-accent">(Próximamente)</span></h4>
            <p className="text-gray-400 text-sm mb-4">Cuando esté lista, vas a poder descargarla desde acá para acceder a tus entrenamientos personalizados.</p>
            <div className="flex flex-wrap gap-3 mb-4">
              <button disabled className="flex items-center px-4 py-2 bg-gray-800 text-gray-500 rounded border border-gray-700 cursor-not-allowed opacity-50 text-xs font-bold uppercase tracking-widest">
                <span className="material-icons text-sm mr-2">phone_iphone</span> iOS (Próximamente)
              </button>
              <button disabled className="flex items-center px-4 py-2 bg-gray-800 text-gray-500 rounded border border-gray-700 cursor-not-allowed opacity-50 text-xs font-bold uppercase tracking-widest">
                <span className="material-icons text-sm mr-2">android</span> Android (Próximamente)
              </button>
            </div>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Avisame cuando salga" 
                className="flex-grow bg-black border border-gray-700 px-4 py-2 text-sm focus:border-accent focus:ring-accent outline-none text-white rounded"
              />
              <button className="bg-accent hover:bg-red-600 text-white px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors whitespace-nowrap">Avisame</button>
            </div>
          </div>

          {/* Social / Links */}
          <div className="col-span-1">
            <h4 className="font-bold uppercase tracking-wider mb-6 text-sm text-accent">Navegación</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/tienda" className="hover:text-white transition-colors">Tienda</Link></li>
              <li><Link to="/ejercicios" className="hover:text-white transition-colors">Librería de Ejercicios</Link></li>
              <li><Link to="/contacto" className="hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest">
          <p>© 2024 Faes Basketball. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
