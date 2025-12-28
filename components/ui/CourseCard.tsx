import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/lib/types';
import Button from './Button';

interface CourseCardProps {
    course: Course;
    featured?: boolean;
}

export default function CourseCard({ course, featured = false }: CourseCardProps) {
    // Badge color based on level
    const getLevelBadgeColor = (level: string) => {
        switch (level) {
            case 'Principiante':
                return 'bg-green-100 text-green-800';
            case 'Intermedio':
                return 'bg-blue-100 text-blue-800';
            case 'Avanzado':
                return 'bg-purple-100 text-purple-800';
            case 'Todos los niveles':
                return 'bg-gradient-to-r from-[#F4C2C2] to-[#E5C977] text-white';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${featured ? 'ring-2 ring-[#D4AF37]' : ''}`}>
            {/* Image Container */}
            <Link href={`/cursos/${course.slug}`}>
                <div className="relative h-64 overflow-hidden">
                    <Image
                        src={course.thumbnail}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Featured badge */}
                    {featured && (
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-[#F4C2C2] to-[#E5C977] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                            ⭐ Destacado
                        </div>
                    )}
                </div>
            </Link>

            {/* Content */}
            <div className="p-6">
                {/* Level Badge */}
                <div className="mb-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getLevelBadgeColor(course.level)}`}>
                        {course.level}
                    </span>
                </div>

                {/* Title */}
                <Link href={`/cursos/${course.slug}`}>
                    <h3 className="text-xl font-bold mb-2 text-[#2D2D2D] group-hover:text-[#D4AF37] transition-colors duration-200 line-clamp-2">
                        {course.title}
                    </h3>
                </Link>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {course.shortDescription}
                </p>

                {/* Course Info */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <span>{course.totalLessons} lecciones</span>
                    </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-3xl font-bold text-[#2D2D2D]">
                            ${course.price.toLocaleString('es-MX')}
                            <span className="text-sm font-normal text-gray-500 ml-1">MXN</span>
                        </p>
                    </div>
                    <Button href={`/cursos/${course.slug}`} variant="primary" size="sm">
                        Ver curso
                    </Button>
                </div>
            </div>
        </div>
    );
}
