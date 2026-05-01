import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag } from 'lucide-react'
import QuantitySelector from '../components/QuantitySelector'
import Button from '../components/Button'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart()

  const shippingCost = cartItems.length > 0 ? 15000 : 0
  const total = getCartTotal() + shippingCost

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-cream py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h1 className="heading-lg mb-2">Keranjang Anda Kosong</h1>
          <p className="text-gray-600 mb-8">
            Mulai berbelanja dan tambahkan menu favorit Anda ke keranjang
          </p>
          <Link to="/menu">
            <Button size="lg">Lihat Menu</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="heading-lg mb-8">Keranjang Belanja</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="card-rounded p-6">
                <div className="flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className="heading-sm mb-2">{item.name}</h3>
                    {item.options?.toppings && item.options.toppings.length > 0 && (
                      <p className="text-xs text-gray-600 mb-2">
                        Topping: {item.options.toppings.join(', ')}
                      </p>
                    )}
                    <p className="font-semibold text-green">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                  </div>

                  {/* Right Side */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-500"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <QuantitySelector
                      quantity={item.quantity}
                      onChange={(qty) => updateQuantity(item.id, qty)}
                    />
                  </div>
                </div>

                {/* Total for item */}
                <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-brown">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="card-rounded p-6 h-fit sticky top-24">
            <h2 className="heading-sm mb-6">Ringkasan Pesanan</h2>

            <div className="space-y-3 mb-6 border-b border-gray-200 pb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>Rp {getCartTotal().toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Ongkir</span>
                <span>
                  {shippingCost > 0 ? (
                    <>Rp {shippingCost.toLocaleString('id-ID')}</>
                  ) : (
                    <span className="text-green font-semibold">Gratis</span>
                  )}
                </span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span className="heading-sm">Total</span>
              <span className="heading-sm text-green">
                Rp {total.toLocaleString('id-ID')}
              </span>
            </div>

            {total < 50000 && (
              <p className="text-xs text-gray-600 mb-4 text-center">
                Belanja minimal Rp 50.000 untuk mendapatkan gratis ongkir
              </p>
            )}

            <Link to="/checkout" className="block w-full">
              <Button size="lg" className="w-full">
                Lanjut ke Checkout
              </Button>
            </Link>

            <Link
              to="/menu"
              className="block text-center mt-4 text-green font-semibold hover:text-opacity-80 transition-opacity"
            >
              Lanjut Belanja
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
