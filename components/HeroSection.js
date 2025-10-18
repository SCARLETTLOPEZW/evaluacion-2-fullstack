import React from 'react';
// Componente Hero Section (Bienvenida)
const HeroSection = () => (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white text-center">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img src="https://placehold.co/1600x900/6F4E37/FFFFFF?text=Cafetal+al+Amanecer" 
             onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/1600x900/6F4E37/FFFFFF?text=Error+Cargando+Imagen'; }}
             alt="Granos de café en un cafetal" className="w-full h-full object-cover"/>
        <div className="relative z-10 p-8">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider" style={{ fontFamily: "'Oswald', sans-serif" }}>Aroma Perfecto</h1>
            <p className="text-lg md:text-2xl mt-4 font-light" style={{ fontFamily: "'Merriweather', serif" }}>Cada taza cuenta una historia, cada sorbo es una experiencia única.</p>
            <button className="mt-8 bg-dorado-tostado text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-dorado-tostado-dark transition duration-300 transform hover:scale-105">
                Explora nuestros cafés
            </button>
        </div>
    </section>
);
export default HeroSection;