import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product, showRating = false }) {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product, 1)
  }

  return (
    <Link to={`/product/${product.id}`}>
      <div className="card-rounded group overflow-hidden cursor-pointer h-full flex flex-col">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-100 h-48 sm:h-56">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
        </div>

        {/* Content */}
        <div className="flex-grow flex flex-col p-4">
          <h3 className="font-semibold text-brown text-lg mb-1 line-clamp-2 group-hover:text-green transition-colors">
            {product.name}
          </h3>

          {showRating && product.rating && (
            <div className="flex items-center gap-1 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-green text-green'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-600">
                {product.rating.toFixed(1)}
              </span>
            </div>
          )}

          <p className="text-sm text-gray-600 mb-4 flex-grow">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-brown text-lg">
              Rp {product.price.toLocaleString('id-ID')}
            </span>
            <button
              onClick={handleAddToCart}
              className="p-2 bg-green hover:bg-opacity-90 text-white rounded-lg transition-all duration-300 hover:shadow-soft"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
