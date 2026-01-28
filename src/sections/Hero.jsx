import React from 'react';
import { MessageCircle, Sparkles, Award } from 'lucide-react';

const Hero = () => {
  const whatsappUrl = "https://wa.me/5215512345678?text=Hola%20Julio,%20me%20gustaría%20agendar%20una%20cita";

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-teal-50 via-white to-therapy-50 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-teal-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-therapy-200/30 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10 pt-24 pb-12 sm:pb-16 w-full">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-4 sm:space-y-6 order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-xs sm:text-sm font-semibold">
              <Sparkles size={16} className="sm:w-[18px] sm:h-[18px]" />
              <span>Terapia Online Profesional</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-gray-900 leading-tight">
              Julio Leal <span className="text-gradient">Coach</span>
            </h1>

            <div className="flex items-start gap-2 sm:gap-3 bg-white/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg border border-teal-100">
              <Award className="text-teal-600 flex-shrink-0 mt-1" size={24} />
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                <span className="font-bold text-gray-900">Experto en Subconsciente.</span> Más del 80% de mis consultantes tienen resultados significativos desde la primera sesión.
              </p>
            </div>

            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
              ¿Quieres sanar alguna herida emocional, algún bloqueo del inconsciente y/o alguna enfermedad física? 
              <span className="font-semibold text-teal-700"> Escríbeme y agendamos una cita.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center"
              >
                <MessageCircle size={20} className="sm:w-6 sm:h-6" />
                <span className="whitespace-nowrap">Agendar Cita por WhatsApp</span>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-700">80%+</div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">Resultados 1ra Sesión</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-700">100%</div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">Online</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-700">24/7</div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">Disponibilidad</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="order-1 md:order-2">
            <div className="relative max-w-md mx-auto md:max-w-none">
              <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-teal-400/30 to-therapy-400/30 rounded-3xl blur-2xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 sm:border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop"
                  alt="Julio Leal Coach - Terapeuta Profesional"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
