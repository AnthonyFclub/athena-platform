import { Course } from '../types';

export const courses: Course[] = [
    {
        id: '1',
        slug: 'extensiones-pestanas-clasicas-principiante',
        title: 'Extensiones de Pestañas Clásicas - Nivel Principiante',
        shortDescription: 'Aprende la técnica clásica de extensiones de pestañas uno a uno desde cero. Perfecto para iniciar tu carrera como lash artist profesional.',
        fullDescription: 'Este curso está diseñado para quienes desean entrar al mundo profesional de las extensiones de pestañas. Aprenderás la técnica clásica (1 a 1) desde los fundamentos hasta la aplicación completa. Dominarás el mapeo de ojos, aislamiento perfecto, adhesivos, curvaturas, y todo lo necesario para ofrecer un servicio profesional de calidad.',
        price: 1997,
        currency: 'MXN',
        level: 'Principiante',
        duration: '4 horas',
        totalLessons: 18,
        thumbnail: '/images/courses/natural-makeup.jpg',
        featured: true,
        category: 'Clásico',

        learningPoints: [
            'Teoría completa de extensiones de pestañas clásicas',
            'Higiene, sanidad y protocolos de seguridad',
            'Anatomía del ojo y ciclo de crecimiento de pestañas',
            'Mapeo de ojos según forma y características',
            'Técnica de aislamiento perfecto',
            'Aplicación clásica uno a uno profesional',
            'Tipos de adhesivos y cómo elegir el correcto',
            'Curvaturas, largos y grosores: guía completa'
        ],

        requirements: [
            'No se necesita experiencia previa',
            'Kit básico de extensiones (se proporciona lista)',
            'Modelo para practicar (puede ser maniquí)'
        ],

        targetAudience: [
            'Personas sin experiencia que quieren ser lash artists',
            'Cosmetólogas que quieren agregar servicios',
            'Emprendedoras buscando un negocio rentable'
        ],

        guarantee: '30 días de garantía de satisfacción o tu dinero de vuelta',

        testimonialIds: [1, 2, 3],

        modules: [
            {
                id: 1,
                title: 'Introducción y Teoría Fundamental',
                duration: '40 min',
                lessons: [
                    { id: 1, title: 'Bienvenida al mundo de las extensiones', duration: '8 min', type: 'video' },
                    { id: 2, title: 'Anatomía del ojo y pestañas naturales', duration: '12 min', type: 'video' }
                ]
            },
            {
                id: 2,
                title: 'Productos y Herramientas',
                duration: '45 min',
                lessons: [
                    { id: 3, title: 'Tu kit esencial de lash artist', duration: '15 min', type: 'video' },
                    { id: 4, title: 'Tipos de adhesivos y curvaturas', duration: '12 min', type: 'video' }
                ]
            }
        ]
    },

    {
        id: '2',
        slug: 'volumen-ruso-avanzado-tecnica-abanicos',
        title: 'Volumen Ruso Avanzado - Técnica de Abanicos',
        shortDescription: 'Domina la técnica de volumen ruso y crea abanicos perfectos de 2D a 6D. Lleva tus habilidades al siguiente nivel profesional.',
        fullDescription: 'El curso más completo de volumen ruso disponible. Aprenderás a crear abanicos perfectos desde 2D hasta 6D, dominar la técnica rusa profesional, y ofrecer servicios de mega volumen que te diferenciarán en el mercado.',
        price: 2997,
        currency: 'MXN',
        level: 'Intermedio',
        duration: '5 horas',
        totalLessons: 25,
        thumbnail: '/images/courses/contouring-advanced.jpg',
        featured: true,
        category: 'Volumen',

        learningPoints: [
            'Teoría completa de extensiones de volumen',
            'Técnica para crear abanicos 2D perfectos',
            'Abanicos 3D, 4D y 5D profesionales',
            'Mega volumen 6D+ para looks dramáticos',
            'Mapeo y diseño para volumen'
        ],

        requirements: [
            'Experiencia con extensiones clásicas (mínimo 50 clientas)',
            'Kit profesional de volumen'
        ],

        targetAudience: [
            'Lash artists que dominan el clásico',
            'Técnicas que quieren ofrecer volumen'
        ],

        guarantee: '30 días de garantía de satisfacción o tu dinero de vuelta',

        testimonialIds: [4, 5, 6],

        modules: [
            {
                id: 1,
                title: 'Fundamentos de Volumen Ruso',
                duration: '45 min',
                lessons: [
                    { id: 1, title: 'Introducción al volumen ruso', duration: '10 min', type: 'video' }
                ]
            }
        ]
    },

    {
        id: '3',
        slug: 'lash-lifting-tinting-profesional',
        title: 'Lash Lifting y Tinting Profesional',
        shortDescription: 'Aprende lifting de pestañas, tintes y laminado profesional. Servicio de alta demanda con excelente retorno de inversión.',
        fullDescription: 'Domina uno de los servicios más solicitados: lash lifting y tinting. Aprenderás la técnica completa de lifting, laminado de pestañas, aplicación de tintes, y cómo ofrecer resultados que duran hasta 8 semanas.',
        price: 1497,
        currency: 'MXN',
        level: 'Intermedio',
        duration: '3 horas',
        totalLessons: 15,
        thumbnail: '/images/courses/glamorous-night.jpg',
        featured: false,
        category: 'Lash Lifting',

        learningPoints: [
            'Teoría completa de lash lifting',
            'Selección de shields/molds según ojo',
            'Productos profesionales y timing',
            'Aplicación de tintes profesionales'
        ],

        requirements: [
            'Kit de lash lifting profesional',
            'Modelo para practicar'
        ],

        targetAudience: [
            'Lash artists que quieren diversificar servicios',
            'Cosmetólogas y esteticistas'
        ],

        guarantee: '30 días de garantía de satisfacción o tu dinero de vuelta',

        testimonialIds: [7, 8],

        modules: [
            {
                id: 1,
                title: 'Introducción al Lash Lifting',
                duration: '30 min',
                lessons: [
                    { id: 1, title: 'Qué es el lash lifting y beneficios', duration: '10 min', type: 'video' }
                ]
            }
        ]
    },

    {
        id: '4',
        slug: 'certificacion-completa-extensiones-pestanas',
        title: 'Certificación Completa en Extensiones de Pestañas',
        shortDescription: 'El programa más completo: de principiante a experta certificada. Clásico, Volumen, Híbrido, Mega Volumen y cómo construir tu negocio exitoso.',
        fullDescription: 'Este es el programa definitivo de certificación en extensiones de pestañas. Desde cero hasta nivel profesional experto, aprenderás TODAS las técnicas: clásico, volumen ruso, híbrido, mega volumen, y más. Incluye módulos completos de negocio, marketing, pricing y cómo construir una carrera exitosa como lash artist.',
        price: 4997,
        currency: 'MXN',
        level: 'Todos los niveles',
        duration: '15 horas',
        totalLessons: 60,
        thumbnail: '/images/courses/complete-professional.jpg',
        featured: true,
        category: 'Programa Completo',

        learningPoints: [
            'Certificación profesional completa reconocida',
            'Dominio total de técnica clásica',
            'Volumen ruso: 2D hasta mega volumen 8D+',
            'Técnica híbrida personalizada',
            'Lash lifting y tinting profesional',
            'Construcción de negocio desde cero',
            'Marketing en redes sociales para lash artists'
        ],

        requirements: [
            'No se necesita experiencia previa (comenzamos desde cero)',
            'Inversión en kit profesional completo'
        ],

        targetAudience: [
            'Cualquier persona que quiere ser lash artist profesional',
            'Emprendedoras buscando iniciar negocio rentable'
        ],

        guarantee: '60 días de garantía de satisfacción o tu dinero de vuelta',

        testimonialIds: [1, 4, 7, 9, 10],

        modules: [
            {
                id: 1,
                title: 'Fundamentos y Teoría Profesional',
                duration: '55 min',
                lessons: [
                    { id: 1, title: 'Bienvenida al programa de certificación', duration: '10 min', type: 'video' }
                ]
            }
        ]
    }
];

// Helper function to get course by slug
export const getCourseBySlug = (slug: string): Course | undefined => {
    return courses.find(course => course.slug === slug);
};

// Helper function to get featured courses
export const getFeaturedCourses = (): Course[] => {
    return courses.filter(course => course.featured);
};

// Helper function to filter courses by level
export const getCoursesByLevel = (level: string): Course[] => {
    return courses.filter(course => course.level === level);
};
