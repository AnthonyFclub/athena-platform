import { FAQ } from '../types';

export const faqs: FAQ[] = [
    {
        id: 1,
        question: '¿Necesito experiencia previa para tomar los cursos?',
        answer: 'No para el curso de Extensiones Clásicas y la Certificación Completa. Los cursos de Volumen Ruso y Lash Lifting requieren conocimientos básicos.',
        category: 'general'
    },
    {
        id: 2,
        question: '¿Por cuánto tiempo tengo acceso a los cursos?',
        answer: 'Acceso de por vida. Puedes ver y repasar las lecciones cuantas veces quieras, sin límite de tiempo.',
        category: 'access'
    },
    {
        id: 3,
        question: '¿Qué productos necesito?',
        answer: 'Cada curso incluye lista detallada de productos. No necesitas marcas caras, te recomendamos opciones profesionales y accesibles.',
        category: 'course-specific'
    },
    {
        id: 4,
        question: '¿Los cursos están en video?',
        answer: 'Sí, todo en video HD. Cada lección muestra claramente cada técnica paso a paso.',
        category: 'course-specific'
    },
    {
        id: 5,
        question: '¿Puedo ver desde mi celular?',
        answer: 'Absolutamente. La  plataforma funciona en computadora, tablet y celular.',
        category: 'access'
    },
    {
        id: 6,
        question: '¿Ofrecen certificado?',
        answer: 'El Curso Completo incluye certificado digital para tu portafolio y redes sociales.',
        category: 'course-specific'
    },
    {
        id: 7,
        question: '¿Hay garantía de devolución?',
        answer: 'Sí, 30 días de garantía (60 días para el Curso Completo). Si no estás satisfecha, te devolvemos tu dinero.',
        category: 'payment'
    },
    {
        id: 8,
        question: '¿Qué métodos de pago aceptan?',
        answer: 'Tarjetas de crédito/débito, PayPal, transferencias. Planes de pago disponibles para el Curso Completo.',
        category: 'payment'
    },
    {
        id: 9,
        question: '¿Puedo hacer preguntas durante el curso?',
        answer: 'Sí, respondemosdudas por correo. Próximamente comunidad privada de estudiantes.',
        category: 'general'
    },
    {
        id: 10,
        question: '¿Los precios están en pesos mexicanos?',
        answer: 'Sí, todos los precios son en MXN. Si estás en otro país, tu banco hace la conversión.',
        category: 'payment'
    }
];

export const getFAQsByCategory = (category: string) => {
    return faqs.filter(faq => faq.category === category);
};

export const getGeneralFAQs = () => {
    return faqs.filter(faq => faq.category === 'general').slice(0, 6);
};
