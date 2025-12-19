
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

const Shop: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-black mb-4">TIENDA</h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm">Equipamiento de alto rendimiento</p>
          <div className="h-1 w-20 bg-accent mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.map((product) => (
            <Link 
              key={product.id} 
              to={`/tienda/${product.id}`}
              className="group flex flex-col h-full bg-white border border-gray-100 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-2xl"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                {product.originalPrice && (
                  <span className="absolute top-4 right-4 bg-accent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                    OFERTA
                  </span>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="bg-white text-black px-6 py-2 font-display font-bold text-xs uppercase tracking-widest">VER DETALLES</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">{product.category}</span>
                <h3 className="font-display font-bold text-xl text-black mb-2 group-hover:text-accent transition-colors">{product.name}</h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-grow">
                  {product.description}
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-display font-bold text-black">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
