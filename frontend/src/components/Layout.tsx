import React from 'react';
import { FileText, Github, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <FileText className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-gray-900">FactoConvert.</span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Outils</Link>
                        <Link to="/pricing" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Tarifs</Link>
                        <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Entreprise</a>
                        <Link to="/login" className="bg-gray-900 text-white px-5 py-2 rounded-full font-medium hover:bg-gray-800 transition-transform transform hover:scale-105 shadow-lg shadow-gray-200">
                            Connexion
                        </Link>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white border-t p-4 space-y-4 shadow-xl">
                    <Link to="/" className="block text-gray-600 font-medium">Outils</Link>
                    <Link to="/pricing" className="block text-gray-600 font-medium">Tarifs</Link>
                    <Link to="/login" className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-bold">Connexion</Link>
                </div>
            )}
        </nav>
    );
};

const Footer = () => (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <div className="bg-blue-600 p-1.5 rounded-lg">
                        <FileText className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-white text-lg">FactoConvert.</span>
                </div>
                <p className="text-sm text-gray-400">
                    L'outil de référence pour les artisans et PME qui veulent gagner du temps sur leur comptabilité.
                </p>
            </div>

            <div>
                <h4 className="font-bold text-white mb-4">Produit</h4>
                <ul className="space-y-2 text-sm">
                    <li>Extracteur PDF</li>
                    <li>Convertisseur Excel</li>
                    <li>API Développeur</li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-white mb-4">Légal</h4>
                <ul className="space-y-2 text-sm">
                    <li>Mentions Légales</li>
                    <li>Confidentialité</li>
                    <li>CGV</li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-white mb-4">Suivez-nous</h4>
                <div className="flex gap-4">
                    <Github className="hover:text-white transition-colors cursor-pointer" />
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
            © 2026 FactoConvert Inc. Tous droits réservés.
        </div>
    </footer>
);

export const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />
            <main className="pt-16">
                {children}
            </main>
            <Footer />
        </div>
    );
};
