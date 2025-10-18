import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductCatalog from './components/ProductCatalog';
import BrewCalculator from './components/BrewCalculator';
import Footer from './components/Footer'; 
export default function App() {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <ProductCatalog />
                <BrewCalculator />
                <Footer />
                


            </main>
        </>
    );
  }
  export { App };

