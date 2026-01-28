import React from 'react';
import { Play } from 'lucide-react';

const Videos = () => {
  // Aquí se pueden agregar IDs reales de videos de YouTube
  const videos = [
    {
      id: "dQw4w9WgXcQ", // Ejemplo - Reemplazar con video real
      title: "Testimonio: Sanación de Ansiedad",
      description: "Caso real de superación de ansiedad crónica"
    },
    {
      id: "dQw4w9WgXcQ", // Ejemplo - Reemplazar con video real
      title: "Técnicas de Trabajo con el Subconsciente",
      description: "Explicación del proceso terapéutico"
    },
    {
      id: "dQw4w9WgXcQ", // Ejemplo - Reemplazar con video real
      title: "Liberación de Bloqueos Emocionales",
      description: "Caso de éxito de transformación personal"
    }
  ];

  return (
    <section id="videos" className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4 sm:mb-6">
            Testimonios y <span className="text-gradient">Casos de Éxito</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed px-4">
            Conoce las experiencias de personas que han transformado sus vidas 
            a través de este trabajo terapéutico
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {videos.map((video, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative aspect-video bg-gray-200">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-heading font-bold text-gray-900 mb-2">
                  {video.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Testimonials Text */}
        <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-gradient-to-br from-teal-50 to-therapy-50 p-6 sm:p-8 rounded-2xl border border-teal-100">
            <div className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-sm sm:text-base text-gray-700 italic mb-3 sm:mb-4">
              "Después de años de terapia tradicional sin resultados, en una sola sesión 
              con Julio sentí una liberación que nunca había experimentado."
            </p>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">- María G.</p>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-therapy-50 p-6 sm:p-8 rounded-2xl border border-teal-100">
            <div className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-sm sm:text-base text-gray-700 italic mb-3 sm:mb-4">
              "Mi vida cambió completamente. Liberé traumas que ni siquiera sabía 
              que tenía. Julio es un profesional excepcional."
            </p>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">- Carlos M.</p>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-therapy-50 p-6 sm:p-8 rounded-2xl border border-teal-100">
            <div className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-sm sm:text-base text-gray-700 italic mb-3 sm:mb-4">
              "Increíble. Desde la primera sesión noté cambios profundos. 
              Por fin pude cerrar ciclos que llevaba arrastrando años."
            </p>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">- Ana L.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Videos;
