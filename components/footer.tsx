import { MessageCircle, Mail, Phone } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contacto" className="bg-foreground text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">CarMarket</h3>
            <p className="text-gray-300">
              La plataforma moderna para vender y comprar autos de particulares sin intermediarios.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Enlaces</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition">Inicio</a></li>
              <li><a href="#autos" className="hover:text-white transition">Autos</a></li>
              <li><a href="#" className="hover:text-white transition">Sobre Nosotros</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contacto</h3>
            <div className="space-y-3">
              <a href="mailto:info@carmarket.com" className="flex items-center gap-2 text-gray-300 hover:text-white transition">
                <Mail size={18} />
                info@carmarket.com
              </a>
              <a href="https://wa.me/5491234567890" className="flex items-center gap-2 text-gray-300 hover:text-white transition">
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <p className="text-center text-gray-400 text-sm">
            © {currentYear} CarMarket. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
