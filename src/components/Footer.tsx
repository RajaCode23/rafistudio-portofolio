import { Code2, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-6 h-6 text-yellow-500" />
              <span className="text-xl font-bold">[MUHAMMAD RAFI ALHAFIZ]</span>
            </div>
            <p className="text-gray-400">
              Web Developer Freelance yang membantu bisnis lokal Indonesia go digital dengan website profesional.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-yellow-500 transition-colors">Tentang Saya</a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-yellow-500 transition-colors">Layanan</a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-400 hover:text-yellow-500 transition-colors">Portfolio</a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-400 hover:text-yellow-500 transition-colors">Harga</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Kontak</h3>
            <ul className="space-y-2 text-gray-400">
              <li>WhatsApp: 083129554123</li>
              <li>Email: rafi@webdev.id</li>
              <li>Lokasi: Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-yellow-500 fill-yellow-500" /> by [MUHAMMAD RAFI ALHAFIZ]
          </p>
          <p className="text-gray-500 text-sm mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
