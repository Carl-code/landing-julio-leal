import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">
              Julio Leal Coach
            </h3>
            <p className="text-gray-400">
              Experto en trabajo con el subconsciente y sanación emocional. 
              Transformando vidas una sesión a la vez.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Sobre Mí
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#videos" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-400">
              <li>WhatsApp: +52 55 1234 5678</li>
              <li>Email: julio.leal@example.com</li>
              <li>Modalidad: 100% Online</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            © {currentYear} Julio Leal Coach. Hecho con <Heart size={16} className="text-red-500" /> para tu bienestar.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
