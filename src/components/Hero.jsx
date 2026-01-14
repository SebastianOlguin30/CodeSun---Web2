import React from 'react';
import { ArrowRight, Code, Cpu } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-bg pt-20">
            <ParticleBackground />

            <div className="container mx-auto px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="space-y-6 lg:max-w-xl animate-fade-in-up">
                    <div className="inline-flex items-center space-x-2 bg-slate-200/50 rounded-full px-4 py-1.5 text-sm font-semibold text-brand-dark mb-2">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-orange"></span>
                        </span>
                        <span>Innovación en desarrollo de software</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-brand-dark">
                        Soluciones Tecnológicas <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-orange-400">
                            A Tu Medida
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-brand-text leading-relaxed">
                        Desarrollamos software como un sastre crea un traje: único, preciso y perfectamente ajustado a tu negocio.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a
                            href="#contact"
                            className="inline-flex justify-center items-center px-8 py-4 bg-brand-orange text-white rounded-lg font-bold text-lg hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-1"
                        >
                            Solicitar Consultoría
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </a>
                        <a
                            href="#portfolio"
                            className="inline-flex justify-center items-center px-8 py-4 border-2 border-brand-dark text-brand-dark rounded-lg font-bold text-lg hover:bg-brand-dark hover:text-white transition-all transform hover:-translate-y-1"
                        >
                            Ver Portfolio
                        </a>
                    </div>
                </div>

                {/* Visual Content */}
                <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '200ms' }}>
                    {/* Abstract Tech Composition */}
                    <div className="relative w-full aspect-square max-w-lg mx-auto">
                        <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl -rotate-6 z-0"></div>
                        <div className="absolute bottom-0 left-0 w-3/4 h-3/4 bg-gradient-to-tr from-orange-50 to-amber-50 rounded-3xl rotate-3 z-0"></div>

                        <div className="absolute inset-4 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200 z-10 flex flex-col p-6 overflow-hidden">
                            {/* Mockup UI */}
                            <div className="w-full flex justify-between items-center mb-6">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                </div>
                                <div className="h-2 w-20 bg-slate-200 rounded-full"></div>
                            </div>

                            <div className="flex-1 grid grid-cols-12 gap-4">
                                {/* Dashboard like elements */}
                                <div className="col-span-3 bg-slate-100 rounded-lg h-full"></div>
                                <div className="col-span-9 space-y-4">
                                    <div className="h-32 bg-brand-dark/5 rounded-lg flex items-center justify-center border border-dashed border-slate-300">
                                        <Code className="text-slate-400 w-10 h-10" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-24 bg-orange-50 rounded-lg border border-orange-100 p-3">
                                            <div className="w-8 h-8 bg-orange-100 rounded-md flex items-center justify-center mb-2">
                                                <Cpu className="text-orange-500 w-4 h-4" />
                                            </div>
                                            <div className="h-2 w-16 bg-orange-200 rounded-full"></div>
                                        </div>
                                        <div className="h-24 bg-blue-50 rounded-lg border border-blue-100 p-3">
                                            <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center mb-2">
                                                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                                            </div>
                                            <div className="h-2 w-16 bg-blue-200 rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -right-4 top-1/4 bg-white p-3 rounded-lg shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                                <div className="flex items-center space-x-2">
                                    <div className="bg-green-100 p-1.5 rounded-full"><div className="w-2 h-2 bg-green-500 rounded-full"></div></div>
                                    <span className="text-xs font-bold text-slate-700">Optimization</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
