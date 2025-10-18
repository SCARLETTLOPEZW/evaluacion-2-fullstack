import React from 'react';
// Componente Product Card (Tarjeta de Producto)
const ProductCard = ({ product }) => (
    <div className="bg-white/50 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition duration-300">
        <img src={product.imageUrl} 
             onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/CCCCCC/3E2723?text=Imagen+no+disponible'; }}
             alt={`Café ${product.name}`} className="w-full h-48 object-cover"/>
        <div className="p-6">
            <h3 className="text-xl font-bold text-marron-cafe">{product.name}</h3>
            <p className="text-gris-cafe mt-2 text-sm h-12">{product.description}</p>
            <div className="mt-4 flex justify-between items-center">
                <span className="text-2xl font-bold text-marron-oscuro">${product.price}</span>
                <button className="bg-marron-cafe text-white px-4 py-2 rounded-full hover:bg-marron-cafe-dark transition duration-300">
                    Agregar
                </button>
            </div>
        </div>
    </div>
);
export default ProductCard;