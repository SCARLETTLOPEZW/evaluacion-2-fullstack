import React from 'react';
// Componente Header (Navegación)
const Header = () => (
    <header className="bg-beige-cafe/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#" className="text-3xl font-bold text-marron-cafe" style={{ fontFamily: "'Oswald', sans-serif" }}>
                AROMA PERFECTO
            </a>
            <div className="hidden md:flex items-center space-x-6">
                <a href="#catalogo" className="text-marron-oscuro hover:text-dorado-tostado transition duration-300">Catálogo</a>
                <a href="#cursos" className="text-marron-oscuro hover:text-dorado-tostado transition duration-300">Cursos</a>
                <a href="#suscripciones" className="text-marron-oscuro hover:text-dorado-tostado transition duration-300">Suscripciones</a>
                <a href="#calculadora" className="text-marron-oscuro hover:text-dorado-tostado transition duration-300">Calculadora</a>
            </div>
            <div className="flex items-center space-x-4">
                <button className="bg-transparent border-2 border-marron-cafe text-marron-cafe px-4 py-2 rounded-full hover:bg-marron-cafe hover:text-white transition duration-300 text-sm font-semibold">
                    Iniciar Sesión
                </button>
                <button className="bg-dorado-tostado text-white px-4 py-2 rounded-full hover:bg-dorado-tostado-dark transition duration-300 text-sm font-semibold">
                    Registrarse
                </button>
            </div>
        </nav>
    </header>
);
export default Header;