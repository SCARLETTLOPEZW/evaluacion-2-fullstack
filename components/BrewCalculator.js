import React, { useState, useEffect } from 'react';
// Componente Brew Calculator
const BrewCalculator = () => {
    const [method, setMethod] = useState('V60');
    const [ratio, setRatio] = useState(16);
    const [coffee, setCoffee] = useState(20);
    const [water, setWater] = useState(320);
    const [activeInput, setActiveInput] = useState('coffee');

    const ratios = {
        'V60': 16,
        'Prensa Francesa': 15,
        'Aeropress': 14,
        'Espresso': 2,
    };

    useEffect(() => {
        if (activeInput === 'coffee') {
            const newWater = Math.round(coffee * ratio);
            if (!isNaN(newWater)) setWater(newWater);
        } else if (activeInput === 'water') {
            const newCoffee = parseFloat((water / ratio).toFixed(1));
            if (!isNaN(newCoffee)) setCoffee(newCoffee);
        }
    }, [coffee, water, ratio, activeInput]);

    const handleMethodChange = (e) => {
        const newMethod = e.target.value;
        const newRatio = ratios[newMethod];
        setMethod(newMethod);
        setRatio(newRatio);
        // Recalculate water based on current coffee and new ratio
        const newWater = Math.round(coffee * newRatio);
        if (!isNaN(newWater)) setWater(newWater);
    };
    
    const handleCoffeeChange = (e) => {
        setActiveInput('coffee');
        const value = parseFloat(e.target.value);
        setCoffee(isNaN(value) ? 0 : value);
    };

    const handleWaterChange = (e) => {
        setActiveInput('water');
        const value = parseFloat(e.target.value);
        setWater(isNaN(value) ? 0 : value);
    };

    return (
        <section id="calculadora" className="bg-white/30 py-16 sm:py-24">
            <div className="container mx-auto px-6 lg:flex lg:items-center lg:gap-12">
                <div className="lg:w-1/2">
                    <h2 className="text-4xl font-bold text-marron-oscuro">Calculadora de Preparación</h2>
                    <p className="mt-4 text-gris-cafe">Encuentra la proporción perfecta de café y agua para tu método de preparación favorito. ¡Logra una extracción ideal en cada taza!</p>
                </div>
                <div className="mt-10 lg:mt-0 lg:w-1/2 bg-white/50 p-8 rounded-lg shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="method" className="block text-sm font-semibold text-marron-cafe">Método</label>
                            <select id="method" value={method} onChange={handleMethodChange} className="mt-1 block w-full bg-transparent border-b-2 border-marron-cafe p-2 text-marron-oscuro focus:outline-none focus:border-dorado-tostado transition">
                                <option>V60</option>
                                <option>Prensa Francesa</option>
                                <option>Aeropress</option>
                                <option>Espresso</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-marron-cafe">Ratio (Agua:Café)</label>
                            <p className="mt-1 block w-full p-2 text-2xl font-bold text-marron-oscuro">1 : {ratio}</p>
                        </div>
                        <div>
                            <label htmlFor="coffee" className="block text-sm font-semibold text-marron-cafe">Café (gramos)</label>
                            <input type="number" id="coffee" value={coffee} onChange={handleCoffeeChange} className="mt-1 block w-full bg-transparent border-b-2 border-marron-cafe p-2 text-marron-oscuro focus:outline-none focus:border-dorado-tostado transition" />
                        </div>
                        <div>
                            <label htmlFor="water" className="block text-sm font-semibold text-marron-cafe">Agua (ml/gramos)</label>
                            <input type="number" id="water" value={water} onChange={handleWaterChange} className="mt-1 block w-full bg-transparent border-b-2 border-marron-cafe p-2 text-marron-oscuro focus:outline-none focus:border-dorado-tostado transition" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default BrewCalculator;