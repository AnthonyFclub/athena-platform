import React from 'react';
import Image from 'next/image';
import { Testimonial } from '@/lib/types';

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
    // Generate stars based on rating
    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <svg
                key={index}
                className={`w-5 h-5 ${index < rating ? 'text-[#D4AF37]' : 'text-gray-300'
                    }`}
                fill="currentColor"
                viewBox="0 0 20 20"
            >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ));
    };

    return (
        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {renderStars(testimonial.rating)}
            </div>

            {/* Quote */}
            <blockquote className="text-gray-700 leading-relaxed mb-6 flex-grow">
                &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            {/* Author Info */}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#F4C2C2]/30">
                    <div className="w-full h-full bg-gradient-to-br from-[#F4C2C2] to-[#D4AF37] flex items-center justify-center text-white text-xl font-bold">
                        {testimonial.name.charAt(0)}
                    </div>
                </div>
                <div>
                    <p className="font-semibold text-[#2D2D2D]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.courseTaken}</p>
                </div>
            </div>
        </div>
    );
}
