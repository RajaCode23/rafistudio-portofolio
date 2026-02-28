import { MessageCircle, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const whatsappNumber = '6283129554123';
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Hubungi Saya</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Punya pertanyaan atau siap mulai project? Hubungi saya sekarang dan dapatkan konsultasi GRATIS!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-yellow-500 p-4 rounded-lg">
                <MessageCircle className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">WhatsApp</h3>
                <p className="text-gray-300">{whatsappNumber}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-yellow-500 p-4 rounded-lg">
                <Mail className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Email</h3>
                <p className="text-gray-300">rafi@webdev.id</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-yellow-500 p-4 rounded-lg">
                <MapPin className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Lokasi</h3>
                <p className="text-gray-300">Indonesia</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
            <h3 className="text-2xl font-bold mb-6">Siap Memulai Project?</h3>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Klik tombol di bawah untuk langsung chat via WhatsApp.
              Saya akan respond dengan cepat dan kita bisa diskusikan project Anda!
            </p>

            <button
              onClick={handleWhatsAppClick}
              className="w-full bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              Chat di WhatsApp
            </button>

            <p className="text-center text-gray-400 text-sm mt-6">
              Response time: &lt; 1 jam (jam kerja)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
