import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Portfolio = () => {
    const projects = [
        {
            title: "FinFlow Analytics",
            category: "Fintech / Dashboard",
            description: "Plataforma de análisis financiero en tiempo real para banca corporativa.",
            tech: ["React", "D3.js", "Node.js"],
            result: "Reducción del 40% en tiempos de reporte manual.",
            gradient: "from-blue-600 to-cyan-500"
        },
        {
            title: "MediCare Connect",
            category: "HealthTech / App",
            description: "Sistema de gestión de pacientes y telemedicina para red de clínicas.",
            tech: ["Next.js", "AWS", "HIPAA Compliant"],
            result: "Atención a 10k+ pacientes simultáneos.",
            gradient: "from-emerald-500 to-teal-400"
        },
        {
            title: "ShopScale E-com",
            category: "E-commerce Headless",
            description: "Infraestructura de comercio electrónico headless de alta conversión.",
            tech: ["Shopify Plus", "Hydrogen", "Tailwind"],
            result: "Aumento del 65% en tasa de conversión móvil.",
            gradient: "from-orange-500 to-amber-500"
        }
    ];

    return (
        <section id="portfolio" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Proyectos Destacados</h2>
                        <p className="text-slate-600 text-lg">
                            Casos de éxito donde la tecnología generó impacto real y medible.
                        </p>
                    </div>
                    <button className="hidden md:flex items-center text-brand-orange font-semibold hover:text-orange-700 transition-colors mt-4 md:mt-0">
                        Ver todos los proyectos <ArrowUpRight className="ml-1 w-5 h-5" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-slate-100"
                        >
                            {/* Image Placeholder */}
                            <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden group-hover:h-52 transition-all duration-300`}>
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                                {/* Mockup decoration */}
                                <div className="absolute bottom-0 left-8 right-8 top-8 bg-white/20 backdrop-blur-sm rounded-t-lg shadow-lg transform translate-y-4 group-hover:translate-y-2 transition-transform duration-500"></div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-bold tracking-wider text-brand-orange uppercase">{project.category}</span>
                                </div>
                                <h3 className="text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-orange transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-slate-100">
                                    <p className="text-sm font-semibold text-slate-700">
                                        <span className="text-green-600 mr-2">● Resultado:</span>
                                        {project.result}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <button className="inline-flex items-center text-brand-orange font-semibold hover:text-orange-700 transition-colors">
                        Ver todos los proyectos <ArrowUpRight className="ml-1 w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
