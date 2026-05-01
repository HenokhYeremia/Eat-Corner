import { Link } from 'react-router-dom'
import { ChevronRight, Star, Truck } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { menuData } from '../data/menuData'
import Button from '../components/Button'

export default function LandingPage() {
  const featuredProducts = menuData.slice(0, 6)
  const testimonials = [
    {
      id: 1,
      name: 'Riska Putri',
      role: 'Mahasiswa',
      content: 'Makanannya enak, delivery cepat, dan harganya affordable. Paling suka sama nasi goreng spesialnya!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    {
      id: 2,
      name: 'Budi Santoso',
      role: 'Pekerja Kantoran',
      content: 'Selalu pesan siang untuk makan kantor. Packing rapi, makanan masih hangat sampai tujuan.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      id: 3,
      name: 'Siti Nurhaliza',
      role: 'Mahasiswa',
      content: 'Cobain yang soto ayam, recommended! Porsi besar, bumbu pas, ngga terlalu pedas.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="heading-xl">
                Makanan Rumahan,
                <br />
                <span className="text-green">Rasa Premium</span>
              </h1>
              <p className="text-lg text-gray-600">
                Pesan makanan hangat dengan cepat dan mudah. Dibuat dengan cinta dan bahan-bahan pilihan untuk kepuasan Anda.
              </p>
              <Link to="/menu">
                <Button size="lg" className="inline-flex items-center gap-2">
                  Pesan Sekarang
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            {/* Right Image */}
            <div className="relative h-80 md:h-96">
              <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-soft-md">
                <img
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=600&fit=crop"
                  alt="Makanan enak"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-brown text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card-rounded bg-green/20 p-6 border-2 border-green">
              <h3 className="heading-md text-white mb-2">Diskon 20%</h3>
              <p className="text-cream/90 mb-3">Untuk pemesanan pertama kamu</p>
              <code className="bg-black/30 px-3 py-1 rounded text-sm font-mono">
                FIRST20
              </code>
            </div>
            <div className="card-rounded bg-green/20 p-6 border-2 border-green flex items-center gap-4">
              <Truck className="w-12 h-12 text-green flex-shrink-0" />
              <div>
                <h3 className="heading-md text-white mb-1">Gratis Ongkir</h3>
                <p className="text-cream/90 text-sm">Untuk pembelian minimal Rp 50.000</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="heading-lg mb-2">Menu Unggulan</h2>
          <p className="text-gray-600">
            Pilihan menu terbaik kami yang paling disukai pelanggan
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} showRating />
          ))}
        </div>

        <div className="text-center">
          <Link to="/menu">
            <Button variant="secondary">
              Lihat Semua Menu
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="heading-lg mb-2">Testimoni Pelanggan</h2>
            <p className="text-gray-600">
              Dengarkan dari pelanggan kami yang puas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="card-rounded p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-green text-green" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-brown">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 text-center">
        <h2 className="heading-lg mb-4">Siap Memesan?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Jangan lewatkan kesempatan untuk menikmati makanan lezat dari EatCozy Corner. Pesan sekarang dan rasakan perbedaannya!
        </p>
        <Link to="/menu">
          <Button size="lg">
            Mulai Memesan Sekarang
          </Button>
        </Link>
      </section>
    </div>
  )
}
