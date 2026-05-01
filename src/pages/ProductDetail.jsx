import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Check } from 'lucide-react'
import QuantitySelector from '../components/QuantitySelector'
import Button from '../components/Button'
import { useCart } from '../context/CartContext'
import { menuData } from '../data/menuData'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = menuData.find(p => p.id === parseInt(id))
  const [quantity, setQuantity] = useState(1)
  const [selectedSpice, setSelectedSpice] = useState('')
  const [selectedToppings, setSelectedToppings] = useState([])
  const [showSuccess, setShowSuccess] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-lg mb-4">Menu tidak ditemukan</h1>
          <Button onClick={() => navigate('/menu')}>Kembali ke Menu</Button>
        </div>
      </div>
    )
  }

  const toggleTopping = (topping) => {
    setSelectedToppings(prev =>
      prev.includes(topping)
        ? prev.filter(t => t !== topping)
        : [...prev, topping]
    )
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      spice: selectedSpice,
      toppings: selectedToppings,
    })
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2000)
  }

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-brown hover:text-green transition-colors mb-8"
        >
          <ChevronLeft className="w-5 h-5" />
          Kembali
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="card-rounded overflow-hidden h-96 md:h-[500px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Name & Price */}
            <div>
              <span className="inline-block px-3 py-1 bg-green text-white rounded-full text-sm font-semibold mb-3">
                {product.category}
              </span>
              <h1 className="heading-xl mb-4">{product.name}</h1>
              <p className="heading-md text-green">
                Rp {product.price.toLocaleString('id-ID')}
              </p>
            </div>

            {/* Description */}
            <div>
              <h3 className="heading-sm mb-2">Deskripsi</h3>
              <p className="text-gray-700 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Spice Level */}
            {product.spiceLevels.length > 0 && (
              <div>
                <h3 className="heading-sm mb-3">Level Pedas</h3>
                <div className="space-y-2">
                  {product.spiceLevels.map(level => (
                    <label
                      key={level}
                      className="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green hover:bg-cream transition-colors"
                    >
                      <input
                        type="radio"
                        name="spice"
                        value={level}
                        checked={selectedSpice === level}
                        onChange={(e) => setSelectedSpice(e.target.value)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="text-brown font-medium">{level}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Toppings */}
            {product.toppings.length > 0 && (
              <div>
                <h3 className="heading-sm mb-3">Pilihan Topping</h3>
                <div className="space-y-2">
                  {product.toppings.map(topping => (
                    <label
                      key={topping}
                      className="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green hover:bg-cream transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedToppings.includes(topping)}
                        onChange={() => toggleTopping(topping)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="text-brown font-medium">{topping}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-600 mb-3">Jumlah</p>
                <QuantitySelector quantity={quantity} onChange={setQuantity} />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="flex-grow"
                >
                  {showSuccess ? (
                    <>
                      <Check className="w-5 h-5 mr-2" />
                      Ditambahkan!
                    </>
                  ) : (
                    'Tambah ke Keranjang'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
