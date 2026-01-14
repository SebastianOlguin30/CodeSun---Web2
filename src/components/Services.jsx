import React from 'react';
import { Globe, Server, Layers, Cloud } from 'lucide-react';

const Services = () => {
    const services = [
        {
            icon: <Globe className="w-8 h-8 text-brand-orange" />,
            title: "Desarrollo de Páginas Web",
            description: "Diseñamos experiencias digitales cautivadoras y responsivas. Optimizamos cada pixel para SEO y conversión, asegurando que tu marca destaque en cualquier dispositivo."
        },
        {
            icon: <Layers className="w-8 h-8 text-brand-orange" />,
            title: "Desarrollo de Apps Web",
            description: "Construimos aplicaciones web robustas y escalables (SaaS, Portales, Dashboards) utilizando las últimas tecnologías para garantizar rendimiento y seguridad."
        },
        {
            icon: <Server className="w-8 h-8 text-brand-orange" />,
            title: "Modernización de Apps",
            description: "Revitalizamos tu software legado. Eliminamos deuda técnica, mejoramos el rendimiento y migramos a arquitecturas modernas sin interrumpir tu operación."
        },
        {
            icon: <Cloud className="w-8 h-8 text-brand-orange" />,
            title: "Modernización de Infraestructura",
            description: "Impulsamos tu migración a la nube. Automatizamos despliegues (CI/CD) y optimizamos costos para una infraestructura ágil y segura."
        }
    ];

    return (
        <section id="services" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Nuestros Servicios</h2>
                    <p className="text-slate-600 text-lg">
                        Combinamos estrategia técnica con ejecución impecable para llevar tu negocio al siguiente nivel digital.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-2xl border border-slate-100 hover:border-orange-100 bg-white hover:bg-orange-50/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-brand-dark mb-3">{service.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
