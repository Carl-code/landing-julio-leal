import React from 'react';
import { Heart, Brain, Zap, Shield } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Brain,
      title: "Trabajo con el Subconsciente",
      description: "Accedemos directamente a la raíz de tus bloqueos emocionales y patrones inconscientes."
    },
    {
      icon: Heart,
      title: "Sanación Emocional",
      description: "Liberación de heridas emocionales profundas que afectan tu bienestar y calidad de vida."
    },
    {
      icon: Zap,
      title: "Resultados Rápidos",
      description: "Más del 80% de mis consultantes experimentan cambios significativos desde la primera sesión."
    },
    {
      icon: Shield,
      title: "Terapia Personalizada",
      description: "Cada sesión está adaptada a tus necesidades específicas y objetivos personales."
    }
  ];

  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4 sm:mb-6">
            ¿Por qué elegir esta <span className="text-gradient">Terapia?</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed px-4">
            Mi enfoque combina técnicas avanzadas de trabajo con el subconsciente para lograr 
            transformaciones profundas y duraderas en tu vida.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-teal-50 to-therapy-50 p-6 sm:p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-teal-100"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-teal-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-gray-900 mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
