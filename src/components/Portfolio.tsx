import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Warung Bu Sari',
    category: 'Landing Page',
    description: 'Landing page modern untuk warung makan lokal dengan menu digital dan tombol order WhatsApp',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Salon Cantik Ayu',
    category: 'Website Salon',
    description: 'Website elegan untuk salon dengan fitur booking online dan galeri hasil kerja',
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Toko Bangunan Maju Jaya',
    category: 'Company Profile',
    description: 'Website company profile profesional dengan katalog produk dan informasi toko lengkap',
    image: 'https://images.pexels.com/photos/5691527/pexels-photo-5691527.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Portfolio</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Beberapa project yang telah saya kerjakan untuk klien
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ExternalLink className="w-12 h-12 text-yellow-500" />
                </div>
              </div>

              <div className="p-6">
                <span className="inline-block bg-yellow-500 text-black text-sm font-semibold px-3 py-1 rounded-full mb-3">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
