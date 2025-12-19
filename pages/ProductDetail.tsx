
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../App';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Producto no encontrado</h2>
          <Link to="/tienda" className="text-accent underline">Volver a la tienda</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, qty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex mb-8 text-sm uppercase font-bold tracking-widest text-gray-400">
          <Link to="/tienda" className="hover:text-black">Tienda</Link>
          <span className="mx-2">/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Product Gallery */}
          <div className="lg:w-1/2">
            <div className="relative aspect-square overflow-hidden bg-gray-100 rounded-xl shadow-inner group">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 flex flex-col">
            <span className="text-accent font-bold uppercase tracking-widest text-xs mb-2">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-black mb-4 leading-none">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl font-display font-bold text-black">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through decoration-red-500">${product.originalPrice}</span>
              )}
            </div>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="mb-10">
              <h3 className="font-display font-bold text-sm mb-4 tracking-widest">DETALLES DEL PRODUCTO</h3>
              <ul className="space-y-3">
                {product.details.map((detail, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-600">
                    <span className="material-icons text-accent text-sm mr-3 mt-0.5">verified</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <div className="flex items-center border border-gray-200 rounded">
                <button 
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="px-4 py-2 hover:bg-gray-100 text-gray-600 transition-colors"
                >-</button>
                <span className="px-6 py-2 font-bold text-lg">{qty}</span>
                <button 
                  onClick={() => setQty(q => q + 1)}
                  className="px-4 py-2 hover:bg-gray-100 text-gray-600 transition-colors"
                >+</button>
              </div>
              <button 
                onClick={handleAddToCart}
                className={`flex-grow bg-black text-white px-8 py-4 font-display font-bold uppercase tracking-widest transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 ${isAdded ? 'bg-green-600' : 'hover:bg-gray-900'}`}
              >
                <span className="material-icons">{isAdded ? 'check_circle' : 'add_shopping_cart'}</span>
                {isAdded ? 'AÑADIDO!' : 'AÑADIR AL CARRITO'}
              </button>
            </div>
            
            <button className="mt-4 w-full bg-surface border-2 border-black text-black px-8 py-4 font-display font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              COMPRAR AHORA (MOCK)
            </button>

            <div className="mt-8 flex items-center gap-4 text-xs text-gray-400 uppercase tracking-widest font-bold">
              <span className="flex items-center gap-1"><span className="material-icons text-sm">local_shipping</span> Envío a todo el país</span>
              <span className="flex items-center gap-1"><span className="material-icons text-sm">security</span> Garantía de fábrica</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
