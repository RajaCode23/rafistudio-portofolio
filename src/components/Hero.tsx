import { ArrowRight, Code2 } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-black text-white flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="flex items-center gap-2 mb-6 animate-fade-in">
          <Code2 className="w-6 h-6 text-yellow-500" />
          <span className="text-yellow-500 font-semibold">Web Developer Freelance</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
          Muhammad Rafi Alhafiz
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-yellow-500 animate-slide-up delay-100">
          Website Profesional untuk Bisnis Lokal yang Ingin Tampil Beda
        </h2>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl animate-slide-up delay-200">
          Saya bantu UMKM dan bisnis lokal punya website keren, cepat, dan siap terima pelanggan — tanpa ribet.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-300">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            Lihat Portfolio Saya
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="border-2 border-yellow-500 text-yellow-500 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 hover:text-black transition-all transform hover:scale-105"
          >
            Hubungi Sekarang
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-yellow-500 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
