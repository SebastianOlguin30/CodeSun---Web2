import React from 'react';
import { Linkedin, Github, Twitter, MapPin, Mail, Phone } from 'lucide-react';
import logo from '../assets/Logo-CodeSun.png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <img src={logo} alt="CodeSun" className="h-8 w-auto opacity-90" />
                            <span className="text-xl font-bold tracking-tight">CodeSun</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Transformamos ideas complejas en soluciones de software elegantes y eficientes. Tu socio tecnológico de confianza.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-slate-200">Empresa</h3>
                        <ul className="space-y-2">
                            <li><a href="#hero" className="text-slate-400 hover:text-brand-orange transition-colors text-sm">Inicio</a></li>
                            <li><a href="#services" className="text-slate-400 hover:text-brand-orange transition-colors text-sm">Servicios</a></li>
                            <li><a href="#portfolio" className="text-slate-400 hover:text-brand-orange transition-colors text-sm">Portfolio</a></li>
                            <li><a href="#contact" className="text-slate-400 hover:text-brand-orange transition-colors text-sm">Contacto</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-slate-200">Servicios</h3>
                        <ul className="space-y-2">
                            <li className="text-slate-400 text-sm">Desarrollo Web</li>
                            <li className="text-slate-400 text-sm">Aplicaciones Móviles</li>
                            <li className="text-slate-400 text-sm">Cloud Solutions</li>
                            <li className="text-slate-400 text-sm">Consultoría IT</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-slate-200">Contacto</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <Mail className="w-5 h-5 text-brand-orange mr-3 mt-0.5" />
                                <span className="text-slate-400 text-sm">contacto@codesun.cl</span>
                            </li>
                            <li className="flex items-start">
                                <Phone className="w-5 h-5 text-brand-orange mr-3 mt-0.5" />
                                <span className="text-slate-400 text-sm">+56 9 9345 6789</span>
                            </li>
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-brand-orange mr-3 mt-0.5" />
                                <span className="text-slate-400 text-sm">Av. Providencia 1234, Of 504<br />Santiago, Chile</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© {currentYear} CodeSun. Todos los derechos reservados.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-slate-300">Privacidad</a>
                        <a href="#" className="hover:text-slate-300">Términos</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
