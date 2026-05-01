import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-brown text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-cream rounded-lg flex items-center justify-center">
                <span className="text-brown font-bold text-lg">E</span>
              </div>
              <h3 className="font-heading font-bold text-xl">EatCozy Corner</h3>
            </div>
            <p className="text-cream/80 text-sm">
              Makanan rumahan dengan rasa premium untuk mahasiswa dan pekerja muda.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Kontak</h4>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+6281234567890"
                className="flex items-center gap-2 hover:text-cream/80 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+62 812-3456-7890</span>
              </a>
              <a
                href="mailto:info@eatcozycorner.com"
                className="flex items-center gap-2 hover:text-cream/80 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>info@eatcozycorner.com</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-cream/20 rounded-lg flex items-center justify-center hover:bg-cream/30 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cream/20 rounded-lg flex items-center justify-center hover:bg-cream/30 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cream/20 rounded-lg flex items-center justify-center hover:bg-cream/30 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream/20 pt-8">
          <p className="text-center text-cream/60 text-sm">
            &copy; 2024 EatCozy Corner. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
