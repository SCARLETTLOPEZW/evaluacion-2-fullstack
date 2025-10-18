import React from 'react';
// Componente Product Catalog
const ProductCatalog = () => (
    <section id="catalogo" className="py-16 sm:py-24">
        <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-center text-marron-oscuro mb-12">Nuestros Favoritos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {productsData.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    </section>
);
export default ProductCatalog;