import { User, Code, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Tentang Saya</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              Halo! Saya web developer freelance yang fokus membantu bisnis lokal Indonesia go digital.
              Saya percaya setiap usaha — sekecil apapun — berhak punya tampilan online yang profesional.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Dengan bantuan teknologi terkini, saya bisa deliver website berkualitas tinggi dalam waktu cepat
              dengan harga yang masuk akal.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-500 p-3 rounded-lg">
                <User className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Fokus pada UMKM</h3>
                <p className="text-gray-600">Spesialisasi membantu bisnis lokal Indonesia tampil profesional di dunia digital</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-500 p-3 rounded-lg">
                <Code className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Teknologi Terkini</h3>
                <p className="text-gray-600">Menggunakan tools dan framework modern untuk hasil yang optimal</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-500 p-3 rounded-lg">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Cepat & Efisien</h3>
                <p className="text-gray-600">Proses kerja yang terstruktur untuk hasil maksimal dalam waktu singkat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
