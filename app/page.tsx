"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const courses = [
    {
      id: 1,
      title: "Clásicas Principiante",
      description: "Aprende la técnica clásica de extensiones de pestañas desde cero",
      price: "1,997",
      image: "/placeholder-course.jpg",
      level: "Principiante",
    },
    {
      id: 2,
      title: "Volumen Ruso Avanzado",
      description: "Domina la técnica de volumen ruso y crea looks espectaculares",
      price: "2,997",
      image: "/placeholder-course.jpg",
      level: "Avanzado",
    },
    {
      id: 3,
      title: "Lash Lifting",
      description: "Técnicas de lash lifting y tinting para resultados naturales",
      price: "1,497",
      image: "/placeholder-course.jpg",
      level: "Intermedio",
    },
    {
      id: 4,
      title: "Certificación Completa",
      description: "Programa completo con todas las técnicas y certificación profesional",
      price: "4,997",
      image: "/placeholder-course.jpg",
      level: "Completo",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "María González",
      role: "Lash Artist Certificada",
      text: "Master Lashes cambió mi vida profesional. Las técnicas que aprendí me permitieron abrir mi propio estudio en solo 6 meses.",
      rating: 5,
    },
    {
      id: 2,
      name: "Ana Martínez",
      role: "Estudiante de Volumen Ruso",
      text: "Los cursos son súper completos y fáciles de seguir. Ahora tengo clientas que vienen desde otras ciudades.",
      rating: 5,
    },
    {
      id: 3,
      name: "Sofía Ramírez",
      role: "Certificación Completa",
      text: "La mejor inversión que he hecho. El material es de calidad premium y el soporte es excepcional.",
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: "¿Necesito experiencia previa?",
      answer: "No, nuestros cursos están diseñados para principiantes. Comenzamos desde lo básico y avanzamos gradualmente hasta técnicas profesionales.",
    },
    {
      question: "¿Por cuánto tiempo tengo acceso a los cursos?",
      answer: "Tienes acceso de por vida a todos los materiales del curso. Puedes revisar las lecciones cuando quieras y a tu propio ritmo.",
    },
    {
      question: "¿Recibiré un certificado al terminar?",
      answer: "Sí, al completar el curso recibirás un certificado digital que puedes compartir con tus clientes y en redes sociales.",
    },
    {
      question: "¿Qué materiales necesito para comenzar?",
      answer: "Cada curso incluye una lista detallada de materiales recomendados. También ofrecemos kits de inicio con todo lo necesario.",
    },
    {
      question: "¿Hay soporte disponible durante el curso?",
      answer: "Sí, tenemos un grupo exclusivo de estudiantes donde puedes hacer preguntas y recibir retroalimentación personalizada.",
    },
  ];

  return (
    <div className="bg-[#FAF0E6]">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 py-20 bg-gradient-to-br from-[#F4C2C2]/20 to-[#D4AF37]/10">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-6 leading-tight">
            Conviértete en Artista
            <span className="block text-[#D4AF37]">Profesional de Pestañas</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#2D2D2D]/80 mb-10 max-w-3xl mx-auto">
            Aprende extensiones de pestañas con cursos online y presenciales. Desde técnicas clásicas hasta volumen ruso avanzado.
          </p>
          <Link
            href="/cursos"
            className="inline-block bg-[#F4C2C2] hover:bg-[#F4C2C2]/90 text-white font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Ver Cursos
          </Link>
        </div>
      </section>

      {/* Sobre Mí Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/tania-bravo.jpg"
                alt="Tania Bravo - Master Lash Artist"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
                Sobre Tania Bravo
              </h2>
              <p className="text-lg font-semibold text-[#D4AF37] mb-4">
                Master Lash Artist
              </p>
              <p className="text-lg text-[#2D2D2D]/80 mb-6 leading-relaxed">
                🏆 CREO ARTISTAS PROFESIONALES DE PESTAÑAS 🏆
              </p>
              <p className="text-lg text-[#2D2D2D]/80 mb-6 leading-relaxed">
                Instructora certificada especializada en formar artistas profesionales de pestañas.
                Cursos online y presenciales diseñados para llevarte de cero a experta.
              </p>
              <p className="text-lg text-[#2D2D2D]/80 mb-6 leading-relaxed">
                Con años de experiencia en la industria, he ayudado a cientos de alumnas a convertirse
                en lash artists profesionales y construir negocios exitosos.
              </p>
              <p className="text-lg text-[#2D2D2D]/80 leading-relaxed">
                En Master Lashes, no solo aprenderás técnicas, sino que también descubrirás cómo construir
                un negocio rentable y sostenible en esta hermosa industria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cursos Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
              Nuestros Cursos
            </h2>
            <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto">
              Elige el programa perfecto para tu nivel y objetivos profesionales
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-[#FAF0E6] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-48 bg-gradient-to-br from-[#F4C2C2] to-[#D4AF37] flex items-center justify-center">
                  <span className="text-white text-5xl">✨</span>
                </div>
                <div className="p-6">
                  <span className="inline-block bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {course.level}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#2D2D2D] mb-2">
                    {course.title}
                  </h3>
                  <p className="text-[#2D2D2D]/70 text-sm mb-4 min-h-[60px]">
                    {course.description}
                  </p>
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="text-3xl font-bold text-[#D4AF37]">
                      ${course.price}
                    </span>
                    <span className="text-[#2D2D2D]/60 text-sm">MXN</span>
                  </div>
                  <Link
                    href="/cursos"
                    className="block w-full bg-[#F4C2C2] hover:bg-[#F4C2C2]/90 text-white text-center font-semibold py-3 rounded-full transition-all duration-300"
                  >
                    Ver Detalles
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
              Lo Que Dicen Nuestras Alumnas
            </h2>
            <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto">
              Historias reales de éxito de nuestra comunidad
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#D4AF37] text-xl">★</span>
                  ))}
                </div>
                <p className="text-[#2D2D2D]/80 mb-6 italic leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-[#2D2D2D]">{testimonial.name}</p>
                  <p className="text-sm text-[#2D2D2D]/60">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-lg text-[#2D2D2D]/70">
              Encuentra respuestas a las dudas más comunes
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#FAF0E6] rounded-xl overflow-hidden shadow-md"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-[#FAF0E6]/80 transition-colors"
                >
                  <span className="font-semibold text-[#2D2D2D] text-lg pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`text-[#D4AF37] text-2xl transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""
                      }`}
                  >
                    ↓
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${openFaq === index ? "max-h-96" : "max-h-0"
                    }`}
                >
                  <p className="px-6 pb-5 text-[#2D2D2D]/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#F4C2C2] to-[#D4AF37]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
            ¿Lista para Comenzar tu Transformación?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Únete a nuestra comunidad de lash artists profesionales y construye el negocio de tus sueños
          </p>
          <Link
            href="/cursos"
            className="inline-block bg-white text-[#2D2D2D] font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Explorar Todos los Cursos
          </Link>
        </div>
      </section>
    </div>
  );
}
