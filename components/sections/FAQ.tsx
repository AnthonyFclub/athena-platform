'use client';

import React, { useState } from 'react';
import { FAQ as FAQType } from '@/lib/types';

interface FAQProps {
    faqs: FAQType[];
}

interface FAQItemProps {
    faq: FAQType;
    isOpen: boolean;
    onToggle: () => void;
}

function FAQItem({ faq, isOpen, onToggle }: FAQItemProps) {
    return (
        <div className="border-b border-gray-200 last:border-b-0">
            <button
                onClick={onToggle}
                className="w-full py-6 px-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200 rounded-lg"
            >
                <span className="font-semibold text-lg text-[#2D2D2D] pr-8">
                    {faq.question}
                </span>
                <svg
                    className={`w-6 h-6 text-[#D4AF37] flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                        }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                </div>
            </div>
        </div>
    );
}

export default function FAQ({ faqs }: FAQProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="section bg-[#FAF0E6] py-20">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#2D2D2D]">
                        Preguntas Frecuentes
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Encuentra respuestas a las preguntas más comunes sobre nuestros cursos
                    </p>
                </div>

                {/* FAQ List */}
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={faq.id}
                            faq={faq}
                            isOpen={openIndex === index}
                            onToggle={() => handleToggle(index)}
                        />
                    ))}
                </div>

                {/* CTA below FAQs */}
                <div className="text-center mt-12">
                    <p className="text-gray-600 mb-4">¿No encuentras lo que buscas?</p>
                    <a
                        href="mailto:contacto@athena.com"
                        className="inline-flex items-center gap-2 text-[#D4AF37] font-semibold hover:underline"
                    >
                        Contáctanos directamente
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
