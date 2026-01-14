import React, { useState } from 'react';
import { CheckCircle, AlertCircle, Send } from 'lucide-react';

const LeadMagnet = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        setTimeout(() => {
            // Basic validation simulation
            if (formData.email && formData.name) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '' });
            } else {
                setStatus('error');
            }
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-white to-slate-100">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">

                    {/* Content Side */}
                    <div className="md:w-5/12 bg-brand-dark p-10 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-4">¿Listo para transformar tu negocio?</h2>
                            <p className="text-slate-300 mb-8 leading-relaxed">
                                Recibe una auditoría tecnológica gratuita y descubre cómo optimizar tu presencia digital.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex items-center text-sm">
                                    <CheckCircle className="text-brand-orange w-5 h-5 mr-3" />
                                    Sin compromiso
                                </li>
                                <li className="flex items-center text-sm">
                                    <CheckCircle className="text-brand-orange w-5 h-5 mr-3" />
                                    Respuesta en 24hrs
                                </li>
                                <li className="flex items-center text-sm">
                                    <CheckCircle className="text-brand-orange w-5 h-5 mr-3" />
                                    100% confidencial
                                </li>
                            </ul>
                        </div>

                        {/* Decoration */}
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-orange rounded-full opacity-20 blur-3xl"></div>
                        <div className="absolute top-10 -left-10 w-40 h-40 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
                    </div>

                    {/* Form Side */}
                    <div className="md:w-7/12 p-10">
                        {status === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-brand-dark mb-2">¡Mensaje Enviado!</h3>
                                <p className="text-slate-600">Gracias por contactarnos. Nuestro equipo te responderá a la brevedad.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-6 text-brand-orange font-semibold hover:underline"
                                >
                                    Enviar otro mensaje
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nombre Completo</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Juan Pérez"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-orange-200 outline-none transition-all text-slate-700 bg-slate-50 focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Empresarial</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="juan@empresa.com"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-orange-200 outline-none transition-all text-slate-700 bg-slate-50 focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+56 9 1234 5678"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-orange-200 outline-none transition-all text-slate-700 bg-slate-50 focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Mensaje (Opcional)</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="3"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-orange-200 outline-none transition-all text-slate-700 bg-slate-50 focus:bg-white resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full py-3.5 bg-brand-orange text-white rounded-lg font-bold text-lg hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 disabled:opacity-70 flex items-center justify-center space-x-2"
                                >
                                    {status === 'submitting' ? (
                                        <span>Enviando...</span>
                                    ) : (
                                        <>
                                            <span>Solicitar Auditoría Gratuita</span>
                                            <Send className="w-5 h-5" />
                                        </>
                                    )}
                                </button>

                                {status === 'error' && (
                                    <div className="flex items-center text-red-500 text-sm mt-2">
                                        <AlertCircle className="w-4 h-4 mr-2" />
                                        Hubo un error al enviar. Por favor revisa los campos.
                                    </div>
                                )}
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LeadMagnet;
