import React from 'react';
import Image from 'next/image';
import Button from '../ui/Button';

interface HeroProps {
    title: string;
    subtitle?: string;
    description: string;
    ctaText: string;
    ctaLink: string;
    secondaryCta?: {
        text: string;
        link: string;
    };
    backgroundImage: string;
    overlay?: boolean;
}

export default function Hero({
    title,
    subtitle,
    description,
    ctaText,
    ctaLink,
    secondaryCta,
    backgroundImage,
    overlay = true,
}: HeroProps) {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={backgroundImage}
                    alt="Hero background"
                    fill
                    className="object-cover"
                    priority
                />
                {overlay && (
                    <div className="absolute inset-0 bg-gradient-to-b from-[#2D2D2D]/60 to-[#2D2D2D]/80" />
                )}
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10 text-center pt-24 pb-16">
                <div className="max-w-4xl mx-auto animate-fade-in">
                    {subtitle && (
                        <p className="text-[#F4C2C2] text-lg md:text-xl font-semibold mb-4 tracking-wide uppercase animate-slide-down">
                            {subtitle}
                        </p>
                    )}

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
                        {title}
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        {description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Button href={ctaLink} variant="primary" size="lg">
                            {ctaText}
                        </Button>

                        {secondaryCta && (
                            <Button href={secondaryCta.link} variant="secondary" size="lg">
                                {secondaryCta.text}
                            </Button>
                        )}
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg
                        className="w-6 h-6 text-white/70"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                    </svg>
                </div>
            </div>
        </section>
    );
}
