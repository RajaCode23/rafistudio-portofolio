import { FileText, Building2, ShoppingCart } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Landing Page',
    description: 'Halaman tunggal yang fokus mengkonversi pengunjung jadi pelanggan. Cocok untuk promosi produk atau layanan spesifik.',
    color: 'from-yellow-400 to-yellow-500'
  },
  {
    icon: Building2,
    title: 'Company Profile',
    description: 'Website multi-halaman yang memperkenalkan bisnis kamu secara lengkap dan profesional kepada calon pelanggan.',
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    icon: ShoppingCart,
    title: 'Toko Online',
    description: 'Website dengan fitur katalog produk, keranjang belanja, dan integrasi WhatsApp untuk closing yang mudah.',
    color: 'from-yellow-600 to-yellow-700'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Layanan</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Solusi website yang disesuaikan dengan kebutuhan bisnis Anda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-900 p-8 rounded-xl hover:transform hover:scale-105 transition-all duration-300 border border-gray-800 hover:border-yellow-500"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-black" />
                </div>

                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
