'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '../ui/Button';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Navigation links
    const navLinks = [
        { href: '/', label: 'Inicio' },
        { href: '/cursos', label: 'Cursos' },
        { href: '/sobre-mi', label: 'Sobre Mí' },
        { href: '/blog', label: 'Blog' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-md py-4'
                    : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative">
                            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#F4C2C2] to-[#D4AF37] bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
                                ATHENA
                            </h1>
                            <p className="text-xs text-gray-600 font-normal -mt-1">Academia de Maquillaje</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-base font-medium transition-colors duration-200 ${pathname === link.href
                                        ? 'text-[#D4AF37]'
                                        : 'text-[#2D2D2D] hover:text-[#D4AF37]'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button - Desktop */}
                    <div className="hidden md:block">
                        <Button href="/cursos" variant="primary" size="md">
                            Ver Cursos
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-[#2D2D2D] hover:text-[#D4AF37] transition-colors"
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden mt-6 pb-6 animate-slide-down">
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`text-lg font-medium transition-colors duration-200 py-2 ${pathname === link.href
                                            ? 'text-[#D4AF37]'
                                            : 'text-[#2D2D2D] hover:text-[#D4AF37]'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Button href="/cursos" variant="primary" size="md" fullWidth>
                                Ver Cursos
                            </Button>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
