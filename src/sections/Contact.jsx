import React from 'react';
import { MessageCircle, Mail, Clock, MapPin } from 'lucide-react';

const Contact = () => {
  const whatsappUrl = "https://wa.me/5215512345678?text=Hola%20Julio,%20me%20gustaría%20agendar%20una%20cita";

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-teal-600 to-teal-800 text-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4 sm:mb-6">
            ¿Listo para Transformar tu Vida?
          </h2>
          <p className="text-lg sm:text-xl text-teal-100 leading-relaxed px-4">
            Da el primer paso hacia tu sanación y bienestar. Agenda tu sesión hoy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Contact Info */}
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/20">
              <h3 className="text-xl sm:text-2xl font-heading font-bold mb-4 sm:mb-6">
                Información de Contacto
              </h3>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-sm sm:text-base">WhatsApp</div>
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-100 hover:text-white transition-colors text-sm sm:text-base"
                    >
                      +52 55 1234 5678
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-sm sm:text-base">Email</div>
                    <a 
                      href="mailto:julio.leal@example.com"
                      className="text-teal-100 hover:text-white transition-colors text-sm sm:text-base break-all"
                    >
                      julio.leal@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-sm sm:text-base">Horario</div>
                    <div className="text-teal-100 text-sm sm:text-base">
                      Lunes a Viernes: 9:00 - 20:00<br />
                      Sábados: 10:00 - 18:00
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-sm sm:text-base">Modalidad</div>
                    <div className="text-teal-100 text-sm sm:text-base">
                      100% Online - Desde cualquier lugar del mundo
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-12 shadow-2xl">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              Agenda tu Primera Sesión
            </h3>
            <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg">
              No esperes más para comenzar tu proceso de sanación. 
              Contáctame por WhatsApp y agendamos tu cita.
            </p>
            
            <div className="bg-teal-50 border-l-4 border-teal-600 p-4 sm:p-6 rounded-lg mb-4 sm:mb-6">
              <p className="text-gray-700 font-medium text-sm sm:text-base">
                ⚡ <span className="font-bold">Promoción especial:</span> Primera consulta 
                con evaluación completa incluida
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full justify-center"
            >
              <MessageCircle size={20} className="sm:w-6 sm:h-6" />
              Contactar por WhatsApp
            </a>

            <p className="text-center text-gray-500 text-xs sm:text-sm mt-3 sm:mt-4">
              Respuesta en menos de 24 horas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
