import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Starter',
    price: 'Rp 750.000',
    features: [
      'Landing page 1 halaman',
      'Desain modern & mobile friendly',
      'Tombol WhatsApp',
      'Revisi 2x',
      'Selesai 3 hari'
    ],
    popular: false
  },
  {
    name: 'Profesional',
    price: 'Rp 2.500.000',
    features: [
      'Website 5 halaman',
      'Desain premium & mobile friendly',
      'Form kontak & WhatsApp',
      'Basic SEO',
      'Revisi 5x',
      'Selesai 7 hari'
    ],
    popular: true
  },
  {
    name: 'Business',
    price: 'Rp 5.000.000',
    features: [
      'Website + toko online',
      'Desain eksklusif & mobile friendly',
      'Katalog produk unlimited',
      'SEO lengkap',
      'Revisi unlimited',
      'Selesai 14 hari'
    ],
    popular: false
  }
];

export default function Pricing() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Paket Harga</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`rounded-xl p-8 ${
                pkg.popular
                  ? 'bg-black text-white border-4 border-yellow-500 transform scale-105'
                  : 'bg-gray-50 border-2 border-gray-200'
              } hover:shadow-2xl transition-all duration-300`}
            >
              {pkg.popular && (
                <div className="bg-yellow-500 text-black text-sm font-bold px-4 py-1 rounded-full inline-block mb-4">
                  PALING POPULER
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{pkg.price}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 ${pkg.popular ? 'text-yellow-500' : 'text-black'} flex-shrink-0 mt-0.5`} />
                    <span className={pkg.popular ? 'text-gray-200' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full py-4 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                  pkg.popular
                    ? 'bg-yellow-500 text-black hover:bg-yellow-400'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Pilih Paket
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
