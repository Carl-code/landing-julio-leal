import React from 'react';
import { Video, Clock, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Sanación de Heridas Emocionales",
      description: "Trabajo profundo para liberar traumas, miedos y dolores del pasado que siguen afectando tu presente.",
      benefits: [
        "Liberación de traumas infantiles",
        "Sanación de relaciones pasadas",
        "Alivio de ansiedad y depresión",
        "Recuperación de la paz interior"
      ]
    },
    {
      title: "Eliminación de Bloqueos Inconscientes",
      description: "Identificación y eliminación de creencias limitantes y patrones inconscientes que te impiden avanzar.",
      benefits: [
        "Superación de autosabotaje",
        "Mejora de autoestima",
        "Claridad mental y emocional",
        "Liberación de patrones repetitivos"
      ]
    },
    {
      title: "Tratamiento de Enfermedades Físicas",
      description: "Abordaje holístico de manifestaciones físicas que tienen origen emocional o psicosomático.",
      benefits: [
        "Comprensión mente-cuerpo",
        "Alivio de dolores crónicos",
        "Mejora del sistema inmune",
        "Bienestar integral"
      ]
    }
  ];

  return (
    <section id="services" className="section-padding bg-gradient-to-br from-teal-50 to-therapy-50 overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4 sm:mb-6">
            Servicios de <span className="text-gradient">Terapia</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed px-4">
            Sesiones personalizadas por videollamada desde la comodidad de tu hogar
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-teal-100"
            >
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="space-y-2 sm:space-y-3">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle className="text-teal-600 flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm sm:text-base text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Session Info */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-teal-100">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-4">
                Modalidad de Sesiones
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Video className="text-teal-600" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">100% Online</div>
                    <div className="text-gray-600 text-xs sm:text-sm">Por videollamada (Zoom/Google Meet)</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-teal-600" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Duración Flexible</div>
                    <div className="text-gray-600 text-xs sm:text-sm">Sesiones de 60-90 minutos</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-6 sm:p-8 text-white">
              <div className="text-3xl sm:text-4xl font-bold mb-2">Primera Sesión</div>
              <div className="text-lg sm:text-xl mb-3 sm:mb-4">Resultados desde el día 1</div>
              <p className="mb-4 sm:mb-6 opacity-90 text-sm sm:text-base">
                La mayoría de mis consultantes experimentan cambios significativos desde la primera sesión.
              </p>
              <a
                href="https://wa.me/5215512345678?text=Hola%20Julio,%20quiero%20agendar%20mi%20primera%20sesión"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-teal-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-block text-sm sm:text-base"
              >
                Agenda tu Primera Sesión
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
