import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sari',
    role: 'Pemilik Warung Bu Sari',
    text: 'Sebelumnya saya pikir bikin website itu mahal dan ribet. Ternyata prosesnya gampang banget dan hasilnya melebihi ekspektasi saya!',
    stars: 5
  },
  {
    name: 'Ayu',
    role: 'Pemilik Salon Cantik Ayu',
    text: 'Website salon saya sekarang kelihatan jauh lebih profesional. Pelanggan baru mulai datang dari Google karena nemuin website saya!',
    stars: 5
  },
  {
    name: 'Budi',
    role: 'Pemilik Toko Maju Jaya',
    text: 'Pelayanannya cepat, responsif, dan hasil kerjanya rapi. Recommended banget buat yang mau website bisnis!',
    stars: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Testimoni</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Apa kata mereka yang sudah bekerja sama dengan saya
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900 p-8 rounded-xl border border-gray-800 hover:border-yellow-500 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-yellow-500 mb-6" />

              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              <div className="border-t border-gray-800 pt-4">
                <p className="font-bold text-lg">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
