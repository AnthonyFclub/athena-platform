import { Testimonial } from '../types';

export const testimonials: Testimonial[] = [
    {
        id: 1,
        name: 'María González',
        photo: '/images/testimonials/maria.jpg',
        quote: 'Este curso cambió mi vida. Ahora trabajo desde casa haciendo pestañas y gano más del doble que antes. ¡Gracias ATHENA!',
        courseTaken: 'Extensiones de Pestañas Clásicas',
        courseSlug: 'extensiones-pestanas-clasicas-principiante',
        rating: 5
    },
    {
        id: 2,
        name: 'Ana Ramírez',
        photo: '/images/testimonials/ana.jpg',
        quote: 'Aprendí el aislamiento perfecto y ahora tengo agenda llena. La instructora explica todo super claro.',
        courseTaken: 'Extensiones de Pestañas Clásicas',
        courseSlug: 'extensiones-pestanas-clasicas-principiante',
        rating: 5
    },
    {
        id: 3,
        name: 'Lucía Torres',
        photo: '/images/testimonials/lucia.jpg',
        quote: 'La inversión se pagó sola en mi primera semana. Técnica profesional 100% recomendado.',
        courseTaken: 'Extensiones de Pestañas Clásicas',
        courseSlug: 'extensiones-pestanas-clasicas-principiante',
        rating: 5
    },
    {
        id: 4,
        name: 'Daniela Méndez',
        photo: '/images/testimonials/daniela.jpg',
        quote: 'El volumen ruso cambió mi negocio. Ahora cobro premium y mis clientas están fascinadas.',
        courseTaken: 'Volumen Ruso Avanzado',
        courseSlug: 'volumen-ruso-avanzado-tecnica-abanicos',
        rating: 5
    },
    {
        id: 5,
        name: 'Gabriela Hernández',
        photo: '/images/testimonials/gabriela.jpg',
        quote: 'Aprendí mega volumen y mis fotos en Instagram son increíbles. Nivel siguiente!',
        courseTaken: 'Volumen Ruso Avanzado',
        courseSlug: 'volumen-ruso-avanzado-tecnica-abanicos',
        rating: 5
    },
    {
        id: 6,
        name: 'Valentina Cruz',
        photo: '/images/testimonials/valentina.jpg',
        quote: 'Set completo de volumen en 2 horas. La velocidad que desarrollé es impresionante.',
        courseTaken: 'Volumen Ruso Avanzado',
        courseSlug: 'volumen-ruso-avanzado-tecnica-abanicos',
        rating: 5
    },
    {
        id: 7,
        name: 'Isabella Morales',
        photo: '/images/testimonials/isabella.jpg',
        quote: 'Lash lifting es perfecto para complementar. Servicio rápido, rentable y mis clientas lo aman.',
        courseTaken: 'Lash Lifting Profesional',
        courseSlug: 'lash-lifting-tinting-profesional',
        rating: 5
    },
    {
        id: 8,
        name: 'Sofía Vargas',
        photo: '/images/testimonials/sofia.jpg',
        quote: 'Agregué lifting a mis servicios. Alta demanda, el curso explica todo perfectamente.',
        courseTaken: 'Lash Lifting Profesional',
        courseSlug: 'lash-lifting-tinting-profesional',
        rating: 5
    },
    {
        id: 9,
        name: 'Camila Ruiz',
        photo: '/images/testimonials/camila.jpg',
        quote: 'De cero conocimiento a negocio exitoso. La certificación completa cambió mi vida!',
        courseTaken: 'Certificación Completa',
        courseSlug: 'certificacion-completa-extensiones-pestanas',
        rating: 5
    },
    {
        id: 10,
        name: 'Andrea López',
        photo: '/images/testimonials/andrea.jpg',
        quote: 'Programa increíblemente completo. Módulos de negocio son oro puro. Vale cada peso.',
        courseTaken: 'Certificación Completa',
        courseSlug: 'certificacion-completa-extensiones-pestanas',
        rating: 5
    }
];

export const getTestimonialsByCourse = (courseSlug: string) => {
    return testimonials.filter(t => t.courseSlug === courseSlug);
};

export const getTestimonialsByIds = (ids: number[]) => {
    return testimonials.filter(t => ids.includes(t.id));
};

export const getRandomTestimonials = (count: number) => {
    const shuffled = [...testimonials].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};
