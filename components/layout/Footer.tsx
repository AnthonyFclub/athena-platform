import React from 'react';
import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#2D2D2D] text-white pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* About Column */}
                    <div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-[#F4C2C2] to-[#D4AF37] bg-clip-text text-transparent mb-4">
                            ATHENA
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">
                            Academia de maquillaje profesional online. Aprende a tu ritmo con los mejores cursos diseñados por expertos.
                        </p>
                        {/* Social Media Icons */}
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-[#F4C2C2] hover:to-[#D4AF37] rounded-full flex items-center justify-center transition-all duration-300 group">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-[#F4C2C2] hover:to-[#D4AF37] rounded-full flex items-center justify-center transition-all duration-300">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                                </svg>
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-[#F4C2C2] hover:to-[#D4AF37] rounded-full flex items-center justify-center transition-all duration-300">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-[#F4C2C2] hover:to-[#D4AF37] rounded-full flex items-center justify-center transition-all duration-300">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-[#F4C2C2]">Enlaces Rápidos</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Inicio
                                </Link>
                            </li>
                            <li>
                                <Link href="/cursos" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Cursos
                                </Link>
                            </li>
                            <li>
                                <Link href="/sobre-mi" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Sobre Mí
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Blog
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-[#F4C2C2]">Soporte</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="#" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Preguntas Frecuentes
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Contacto
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Política de Privacidad
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm">
                                    Términos y Condiciones
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-[#F4C2C2]">Newsletter</h4>
                        <p className="text-gray-300 text-sm mb-4">
                            Recibe tips de maquillaje y ofertas exclusivas
                        </p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Tu email"
                                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-sm"
                            />
                            <button
                                type="submit"
                                className="px-6 py-2 bg-gradient-to-r from-[#F4C2C2] to-[#D4AF37] text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 text-sm"
                            >
                                Suscribirse
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 mt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm">
                            © {currentYear} ATHENA Academia de Maquillaje. Todos los derechos reservados.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <Link href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                                Aviso Legal
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                                Cookies
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
