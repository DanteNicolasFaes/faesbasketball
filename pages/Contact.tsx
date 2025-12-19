
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-white py-12 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-black mb-4">CONTACTO</h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm max-w-2xl mx-auto">
            ¿Tienes dudas sobre envíos, pedidos mayoristas o quieres que visitemos tu club? Escríbenos.
          </p>
          <div className="h-1 w-20 bg-accent mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form */}
          <div className="bg-surface p-8 md:p-12 shadow-sm rounded-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Nombre</label>
                  <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-accent transition-colors" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email</label>
                  <input type="email" className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-accent transition-colors" placeholder="ejemplo@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Asunto</label>
                <select className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-accent transition-colors">
                  <option>Consulta General</option>
                  <option>Ventas Mayoristas / Clubes</option>
                  <option>Estado de mi Pedido</option>
                  <option>Sugerencias</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Mensaje</label>
                <textarea rows={5} className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-accent transition-colors" placeholder="¿Cómo podemos ayudarte?"></textarea>
              </div>
              <button className="w-full bg-black text-white font-display font-bold uppercase tracking-widest py-4 hover:bg-accent transition-all shadow-xl">
                ENVIAR MENSAJE
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <div className="space-y-12">
              <div className="flex items-start gap-6">
                <div className="bg-black text-white p-4 rounded shadow-lg">
                  <span className="material-icons">location_on</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">OFICINA CENTRAL</h3>
                  <p className="text-gray-500">Calle del Baloncesto 123,<br />Buenos Aires, Argentina</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-black text-white p-4 rounded shadow-lg">
                  <span className="material-icons">email</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">CONSULTAS DIRECTAS</h3>
                  <p className="text-gray-500">info@faesbasketball.com<br />Respondemos en menos de 24hs.</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-black text-white p-4 rounded shadow-lg">
                  <span className="material-icons">groups</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">REDES SOCIALES</h3>
                  <div className="flex gap-4 mt-2">
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors"><span className="material-icons">facebook</span></a>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors"><span className="material-icons">camera_alt</span></a>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors"><span className="material-icons">smart_display</span></a>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <h4 className="font-display font-bold text-sm mb-4 tracking-widest text-gray-400 uppercase">PREGUNTAS RÁPIDAS</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="material-icons text-accent text-sm">help_outline</span>
                    <span className="text-sm font-bold uppercase">¿Hacen envíos al interior?</span>
                    <span className="text-sm text-gray-500">Sí, a todo el país.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-icons text-accent text-sm">help_outline</span>
                    <span className="text-sm font-bold uppercase">¿Venden a clubes?</span>
                    <span className="text-sm text-gray-500">Totalmente, consulta packs mayoristas.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
