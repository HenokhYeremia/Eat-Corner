import { useState, useEffect } from 'react'
import { ChefHat, Clock, Leaf, DollarSign, MapPin, Phone, Mail, Share2, MessageCircle, Star } from 'lucide-react'
import './App.css'

const App = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-white">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ChefHat className="w-8 h-8 text-coffee-brown" />
            <span className="text-2xl font-bold font-poppins text-coffee-brown">EatCozy</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="text-gray-700 hover:text-coffee-brown transition">About</a>
            <a href="#menu" className="text-gray-700 hover:text-coffee-brown transition">Menu</a>
            <a href="#why" className="text-gray-700 hover:text-coffee-brown transition">Why Us</a>
            <a href="#contact" className="text-gray-700 hover:text-coffee-brown transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-24 pb-16 md:pb-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-warm-green/10 -z-10"></div>
        
        {/* Floating decorative elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-cream rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-20 left-5 w-40 h-40 bg-warm-green/20 rounded-full blur-3xl opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-poppins text-coffee-brown mb-4 leading-tight">
              EatCozy Corner
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-6 font-poppins">
              Makanan Rumahan dengan Sentuhan Premium
            </p>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Nikmati cita rasa autentik dengan bahan-bahan pilihan berkualitas tinggi. Setiap hidangan kami dibuat dengan cinta dan perhatian terhadap detail untuk memberikan pengalaman kuliner yang tak terlupakan.
            </p>
            <button className="px-6 md:px-8 py-3 md:py-4 bg-coffee-brown text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 inline-block">
              Lihat Menu
            </button>
          </div>

          {/* Hero Image with floating elements */}
          <div className="mt-16 relative">
            <div className="relative w-full h-96 md:h-[500px] bg-gradient-to-br from-cream to-orange-100 rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-4">🍜</div>
                  <p className="text-coffee-brown font-poppins text-xl">Hidangan Spesial Kami</p>
                </div>
              </div>
              
              {/* Floating food elements */}
              <div className="absolute top-10 right-10 text-5xl animate-float">🥘</div>
              <div className="absolute bottom-10 left-10 text-5xl animate-float" style={{animationDelay: '1s'}}>🍲</div>
              <div className="absolute top-1/3 left-5 text-4xl animate-float" style={{animationDelay: '0.5s'}}>🥗</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="h-96 md:h-[500px] bg-gradient-to-br from-coffee-brown/10 to-warm-green/10 rounded-2xl overflow-hidden shadow-xl">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">👨‍🍳</div>
                    <p className="text-coffee-brown font-poppins">Dibuat dengan Passion</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="fade-in-element">
              <h2 className="text-4xl md:text-5xl font-poppins font-bold text-coffee-brown mb-6">
                Tentang Kami
              </h2>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                EatCozy Corner adalah hasil dari passion kami untuk membuat makanan rumahan yang berkualitas tinggi. Kami memahami bahwa setiap pelanggan menginginkan cita rasa autentik dengan bahan-bahan terbaik.
              </p>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                Setiap hidangan kami dibuat fresh setiap hari menggunakan bahan-bahan pilihan dari supplier terpercaya. Kami berkomitmen untuk memberikan pengalaman kuliner yang warm dan memorable.
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Dengan sentuhan premium dan perhatian terhadap detail, kami menghadirkan comfort food yang tidak hanya lezat tetapi juga memberikan nilai dan kepuasan maksimal.
              </p>
              <button className="px-6 md:px-8 py-3 md:py-4 border-2 border-coffee-brown text-coffee-brown rounded-lg font-medium transition-all duration-300 hover:bg-coffee-brown hover:text-white">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section id="menu" className="section-padding bg-cream/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-coffee-brown mb-4">
              Menu Pilihan Kami
            </h2>
            <p className="text-gray-700 text-lg">Cita rasa autentik dengan sentuhan modern</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { emoji: '🍜', name: 'Mie Ayam Premium', desc: 'Mie telur dengan kuah kaldu ayam original', price: 'Rp 35.000' },
              { emoji: '🍚', name: 'Nasi Goreng Spesial', desc: 'Nasi goreng dengan telur, shrimp, dan garnish premium', price: 'Rp 45.000' },
              { emoji: '🥘', name: 'Soto Ayam Tradisional', desc: 'Resep turun-temurun dengan rempah pilihan', price: 'Rp 32.000' },
              { emoji: '🍲', name: 'Gado-Gado Premium', desc: 'Sayuran segar dengan saus kacang homemade', price: 'Rp 28.000' },
              { emoji: '🥗', name: 'Salad Sayuran Fresh', desc: 'Salad organik dengan dressing vinaigrette', price: 'Rp 30.000' },
              { emoji: '🍗', name: 'Ayam Goreng Crispy', desc: 'Ayam segar dengan bumbu rahasia', price: 'Rp 40.000' },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="fade-in-element bg-white rounded-2xl overflow-hidden card-shadow p-6 hover:scale-105 transition-transform duration-300"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="text-6xl mb-4">{item.emoji}</div>
                <h3 className="text-xl font-poppins font-bold text-coffee-brown mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <p className="text-2xl font-poppins font-bold text-warm-green">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-coffee-brown mb-4">
              Mengapa Pilih Kami?
            </h2>
            <p className="text-gray-700 text-lg">Komitmen kami untuk kualitas dan kepuasan Anda</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { Icon: Leaf, title: 'Bahan Segar', desc: 'Bahan berkualitas dipilih setiap hari' },
              { Icon: Clock, title: 'Cepat & Tepat', desc: 'Pesanan disiapkan dengan cepat dan akurat' },
              { Icon: ChefHat, title: 'Homemade Taste', desc: 'Rasa autentik rumahan dengan cinta' },
              { Icon: DollarSign, title: 'Harga Terjangkau', desc: 'Kualitas premium dengan harga adil' },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="fade-in-element text-center bg-gradient-to-br from-cream/40 to-warm-green/10 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="flex justify-center mb-4">
                  <item.Icon className="w-16 h-16 text-warm-green" />
                </div>
                <h3 className="text-xl font-poppins font-bold text-coffee-brown mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-padding bg-cream/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-coffee-brown mb-4">
              Galeri Kami
            </h2>
            <p className="text-gray-700 text-lg">Setiap hidangan adalah karya seni kuliner</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {['🍜', '🍚', '🥘', '🍲', '🥗', '🍗', '🍝', '🍛'].map((emoji, idx) => (
              <div
                key={idx}
                className="fade-in-element aspect-square bg-gradient-to-br from-cream to-orange-100 rounded-xl overflow-hidden card-shadow flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer"
                style={{animationDelay: `${idx * 0.08}s`}}
              >
                <span className="text-6xl md:text-7xl">{emoji}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section id="testimonials" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-coffee-brown mb-4">
              Apa Kata Pelanggan Kami
            </h2>
            <p className="text-gray-700 text-lg">Kepuasan pelanggan adalah prioritas kami</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { avatar: '👩‍💼', name: 'Sarah Wijaya', role: 'Business Owner', review: 'Makanannya sangat lezat dan berkualitas! Saya sering pesan untuk keluarga saya. Recommended!', rating: 5 },
              { avatar: '👨‍💻', name: 'Budi Santoso', role: 'Professional', review: 'Porsi besar, cita rasa nyaman, dan harga sangat terjangkau. Top banget!', rating: 5 },
              { avatar: '👩‍🎓', name: 'Nina Kusuma', role: 'Student', review: 'Makanan homemade terbaik yang pernah saya coba. Pasti balik lagi!', rating: 5 },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="fade-in-element bg-gradient-to-br from-cream/40 to-white rounded-2xl p-8 card-shadow"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{testimonial.avatar}</span>
                  <div>
                    <h4 className="font-poppins font-bold text-coffee-brown">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warm-green text-warm-green" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gradient-to-b from-cream/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-coffee-brown mb-4">
              Hubungi Kami
            </h2>
            <p className="text-gray-700 text-lg">Kami siap melayani Anda dengan sepenuh hati</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              {[
                { Icon: MapPin, label: 'Alamat', value: 'Jl. Kebun Raya No. 123, Jakarta Pusat' },
                { Icon: Phone, label: 'WhatsApp', value: '+62 812-3456-7890' },
                { Icon: Mail, label: 'Email', value: 'hello@eatcozycorner.com' },
                { Icon: Clock, label: 'Jam Operasional', value: 'Senin - Minggu | 10.00 - 22.00 WIB' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="fade-in-element flex items-start gap-4 bg-white rounded-xl p-6 card-shadow"
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="p-3 bg-cream rounded-lg">
                    <item.Icon className="w-6 h-6 text-coffee-brown" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-coffee-brown mb-1">{item.label}</h4>
                    <p className="text-gray-700">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons & Map */}
            <div className="space-y-6">
              <div className="fade-in-element">
                <div className="h-80 bg-gradient-to-br from-coffee-brown/20 to-warm-green/20 rounded-2xl overflow-hidden shadow-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-coffee-brown mx-auto mb-4 opacity-50" />
                    <p className="text-gray-700 font-poppins">Map Location</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button className="fade-in-element flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </button>
                <button className="fade-in-element flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg">
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-coffee-brown text-white py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="w-8 h-8" />
                <span className="text-2xl font-bold font-poppins">EatCozy</span>
              </div>
              <p className="text-cream/80">Makanan rumahan dengan sentuhan premium. Dibuat dengan cinta untuk Anda.</p>
            </div>
            
            <div>
              <h4 className="font-poppins font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-cream/80">
                <li><a href="#menu" className="hover:text-white transition">Menu</a></li>
                <li><a href="#about" className="hover:text-white transition">Tentang Kami</a></li>
                <li><a href="#contact" className="hover:text-white transition">Kontak</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-poppins font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <Share2 className="w-6 h-6 cursor-pointer hover:text-cream transition" />
                <MessageCircle className="w-6 h-6 cursor-pointer hover:text-cream transition" />
                <Mail className="w-6 h-6 cursor-pointer hover:text-cream transition" />
              </div>
            </div>
          </div>
          
          <div className="border-t border-cream/30 pt-8 text-center text-cream/80">
            <p>&copy; 2024 EatCozy Corner. All rights reserved. Made with ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
