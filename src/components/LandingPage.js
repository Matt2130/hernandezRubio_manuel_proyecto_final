import React from 'react';
import './Landing.css';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-surface font-body text-on-surface">
            {/* Navegación */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-surface shadow-sm px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">♜ Torre Fuerte</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-secondary">
                    <a href="#sobre-nosotros" className="hover:text-primary transition-colors">Sobre Nosotros</a>
                    <a href="#cursos" className="hover:text-primary transition-colors">Cursos</a>
                    <a href="#programas" className="hover:text-primary transition-colors">Programas</a>
                    <a href="#contacto" className="hover:text-primary transition-colors">Contacto</a>
                </div>
                <button className="bg-primary text-on-primary px-6 py-2 rounded-md font-bold hover:opacity-90 transition-opacity">
                    Empezar
                </button>
            </nav>

            {/* Hero Section */}
            <header className="pt-32 pb-20 px-6 text-center max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-headline font-bold mb-6 text-on-surface">
                    Escuela de Ajedrez Torre Fuerte
                </h1>
                <p className="text-xl text-secondary mb-10 leading-relaxed">
                    Aprende el arte del ajedrez en un ambiente familiar para todas las edades. Desarrolla estrategia, concentración y pensamiento crítico mientras te diviertes.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="bg-primary text-on-primary px-8 py-3 rounded-md font-bold text-lg hover:opacity-90 transition-opacity">
                        Empezar
                    </button>
                    <button className="bg-surface-container-low text-on-surface px-8 py-3 rounded-md font-bold text-lg hover:bg-surface-container-high transition-colors">
                        Conocer más
                    </button>
                </div>
                <div className="mt-16 rounded-2xl overflow-hidden shadow-xl border border-outline-variant">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-v9hP_mX_zQyC-U9SiuFLc4Vduhp-AuzovyaoUKJ4JVgs_oGb0kEkXB537Gs84hcf9BOlvvs2D74e44fUKn9fSRDXj1tAwSPOaiQzoF9i40M0hWYYFeKLBeHqpLctNFnKxN0MoUI0qfKaX2LOglMU5-f9nr9jIfR67iQl-KMSMjZ8OcRqtjIav-q5KJc4HrhkrBu--yJcwF9D8WopVz8aEy77WMFteaxXiNkb2dQCNsFi-JveeYzB"
                        alt="Clase de ajedrez en Torre Fuerte"
                        className="w-full h-auto object-cover"
                    />
                </div>
            </header>

            {/* Sección Sobre Nosotros */}
            <section id="sobre-nosotros" className="py-20 px-6 bg-surface-container-lowest">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="inline-block px-3 py-1 bg-primary-container text-on-primary-container text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                            Nuestra Filosofía
                        </span>
                        <h2 className="text-4xl font-bold mb-6 text-on-surface">Mucho más que un juego</h2>
                        <p className="text-lg text-secondary mb-8 leading-relaxed">
                            En Torre Fuerte, creemos que el ajedrez es una herramienta poderosa para el desarrollo personal y familiar. Nuestro enfoque no es solo crear campeones, sino fomentar un ambiente donde abuelos, padres e hijos puedan conectar a través del respeto, la paciencia y la estrategia.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">✓</div>
                                <span className="text-secondary font-medium">Ambiente familiar y seguro</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">✓</div>
                                <span className="text-secondary font-medium">Desarrollo cognitivo integral</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">✓</div>
                                <span className="text-secondary font-medium">Conexión intergeneracional</span>
                            </li>
                        </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-4 h-[500px]">
                        <img src="https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover rounded-2xl" alt="Niño jugando ajedrez" />
                        <img src="https://images.unsplash.com/photo-1528819622765-d6bcf132f793?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover rounded-2xl mt-12" alt="Pieza de ajedrez" />
                    </div>
                </div>
            </section>

            {/* Sección Cursos */}
            <section id="cursos" className="py-20 px-6">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Cursos diseñados para ti</h2>
                    <p className="text-lg text-secondary max-w-2xl mx-auto">
                        Ofrecemos programas estructurados para todos los niveles y edades, garantizando un aprendizaje progresivo y divertido.
                    </p>
                </div>
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Niños", desc: "Introducción lúdica al ajedrez. Desarrollamos la concentración y memoria a través de juegos y dinámicas divertidas.", icon: "👶" },
                        { title: "Adultos", desc: "Clases para principiantes y aficionados. Mejora tu visión táctica, aprende aperturas sólidas y disfruta de partidas amistosas.", icon: "👤" },
                        { title: "Competitivo", desc: "Entrenamiento avanzado para torneos. Análisis profundo, preparación de repertorio y psicología deportiva.", icon: "🏆", dark: true }
                    ].map((curso, i) => (
                        <div key={i} className={`p-8 rounded-2xl border ${curso.dark ? 'bg-primary text-on-primary' : 'bg-surface border-outline-variant'} shadow-sm flex flex-col justify-between`}>
                            <div>
                                <span className="text-4xl mb-6 block">{curso.icon}</span>
                                <h3 className="text-2xl font-bold mb-4">{curso.title}</h3>
                                <p className={`mb-8 ${curso.dark ? 'text-on-primary/80' : 'text-secondary'}`}>{curso.desc}</p>
                            </div>
                            <button className={`flex items-center gap-2 font-bold ${curso.dark ? 'text-white' : 'text-primary'}`}>
                                Ver detalles <span>→</span>
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer / Contacto */}
            <footer id="contacto" className="bg-surface-container-low pt-20 pb-10 px-6 border-t border-outline-variant">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 mb-20">
                    <div className="bg-surface p-8 rounded-2xl shadow-sm border border-outline-variant">
                        <h2 className="text-3xl font-bold mb-4">Ponte en contacto</h2>
                        <p className="text-secondary mb-8">¿Tienes alguna pregunta o quieres inscribirte? Estamos aquí para ayudarte a dar el primer paso en el tablero.</p>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <span className="text-primary font-bold">📍</span>
                                <div>
                                    <p className="font-bold">Dirección</p>
                                    <p className="text-secondary">Calle Falsa 123, Ciudad, CP 12345</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-primary font-bold">📞</span>
                                <div>
                                    <p className="font-bold">Teléfono</p>
                                    <p className="text-secondary">+1 234 567 890</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-primary font-bold">✉</span>
                                <div>
                                    <p className="font-bold">Email</p>
                                    <p className="text-secondary">info@torrefuerte.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-outline-variant bg-surface h-[400px]">
                        {/* Marcador de Mapa */}
                        <div className="w-full h-full bg-gray-100 flex items-center justify-center text-secondary italic">
                            [Espacio para Mapa Interactivo]
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 pt-10 border-t border-outline-variant text-sm text-secondary">
                    <p>© 2024 Escuela de Ajedrez Torre Fuerte. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:underline">Privacidad</a>
                        <a href="#" className="hover:underline">Términos</a>
                        <a href="#" className="hover:underline">Soporte</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;