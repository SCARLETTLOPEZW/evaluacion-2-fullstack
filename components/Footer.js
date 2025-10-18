import React from 'react';
// Componente Footer
const Footer = () => (
    <footer className="bg-marron-cafe text-beige-cafe pt-12">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-2xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>AROMA PERFECTO</h3>
                    <p className="mt-2 text-sm opacity-80">Pasión por el café de especialidad desde 2004.</p>
                </div>
                <div>
                    <h4 className="font-bold uppercase tracking-wider">Explora</h4>
                    <ul className="mt-4 space-y-2 text-sm">
                        <li><a href="#catalogo" className="opacity-80 hover:opacity-100">Catálogo</a></li>
                        <li><a href="#cursos" className="opacity-80 hover:opacity-100">Cursos</a></li>
                        <li><a href="#suscripciones" className="opacity-80 hover:opacity-100">Suscripciones</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold uppercase tracking-wider">Contacto</h4>
                    <p className="mt-4 text-sm opacity-80">Av. Siempre Viva 742, Santiago</p>
                    <p className="text-sm opacity-80">contacto@aromaperfecto.cl</p>
                    <p className="text-sm opacity-80">(+56) 9 1234 5678</p>
                </div>
                <div>
                    <h4 className="font-bold uppercase tracking-wider">Síguenos</h4>
                    <div className="flex mt-4 space-x-4">
                        {/* Icons would go here */}
                    </div>
                </div>
            </div>
            <div className="mt-8 border-t border-beige-cafe/20 py-6 text-center text-sm opacity-60">
                <p>&copy; {new Date().getFullYear()} Cafetería Aroma Perfecto. Todos los derechos reservados.</p>
            </div>
        </div>
    </footer>
);
export default Footer;