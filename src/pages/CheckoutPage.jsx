import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { useCart } from '../context/CartContext'
import { User, Phone, MapPin, CreditCard } from 'lucide-react'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { cartItems, getCartTotal, clearCart, user } = useCart()
  const [showSuccess, setShowSuccess] = useState(false)

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    paymentMethod: 'cod',
  })

  const shippingCost = cartItems.length > 0 ? 15000 : 0
  const total = getCartTotal() + shippingCost

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Validate form
    if (!formData.name || !formData.phone || !formData.address) {
      alert('Mohon isi semua field')
      return
    }
    // Show success modal
    setShowSuccess(true)
  }

  const handleClose = () => {
    setShowSuccess(false)
    clearCart()
    navigate('/')
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-cream py-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="heading-lg mb-4">Keranjang Anda Kosong</h1>
          <p className="text-gray-600 mb-8">
            Kembali ke menu untuk menambahkan item
          </p>
          <Button onClick={() => navigate('/menu')}>Kembali ke Menu</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="heading-lg mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            {/* Customer Info */}
            <div className="card-rounded p-6">
              <h2 className="heading-md mb-6">Data Penerima</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-brown mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-brown mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="08xxxxxxxxxx"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-brown mb-2">
                    Alamat Lengkap
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Jalan, nomor rumah, kelurahan, kecamatan"
                    className="input-field resize-none h-28"
                    required
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card-rounded p-6">
              <h2 className="heading-md mb-6">Metode Pembayaran</h2>

              <div className="space-y-3">
                <label className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green hover:bg-cream transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />
                  <div>
                    <p className="font-semibold text-brown">
                      Bayar di Tempat (COD)
                    </p>
                    <p className="text-sm text-gray-600">
                      Bayar saat pesanan tiba
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green hover:bg-cream transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="transfer"
                    checked={formData.paymentMethod === 'transfer'}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />
                  <div>
                    <p className="font-semibold text-brown">
                      Transfer Bank
                    </p>
                    <p className="text-sm text-gray-600">
                      Transfer ke rekening kami
                    </p>
                  </div>
                </label>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Buat Pesanan
            </Button>
          </form>

          {/* Order Summary */}
          <div className="card-rounded p-6 h-fit sticky top-24">
            <h2 className="heading-sm mb-6">Ringkasan Pesanan</h2>

            <div className="space-y-3 mb-6 max-h-80 overflow-y-auto">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <p className="text-brown font-medium">{item.name}</p>
                    <p className="text-gray-600 text-xs">x{item.quantity}</p>
                  </div>
                  <p className="text-brown font-semibold">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>Rp {getCartTotal().toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Ongkir</span>
                <span>Rp {shippingCost.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="heading-sm">Total</span>
              <span className="heading-sm text-green">
                Rp {total.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal isOpen={showSuccess} onClose={handleClose} title="Pesanan Berhasil">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green/20 rounded-full flex items-center justify-center mx-auto">
            <svg
              className="w-8 h-8 text-green"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div>
            <h3 className="heading-md mb-2">Terima kasih!</h3>
            <p className="text-gray-600 mb-2">
              Pesanan Anda telah kami terima dan sedang diproses.
            </p>
            <p className="text-sm text-gray-500">
              Driver akan menghubungi Anda sebentar lagi.
            </p>
          </div>
          <div className="bg-cream p-4 rounded-lg mt-4">
            <p className="text-xs text-gray-600">Nomor Pesanan</p>
            <p className="font-mono font-bold text-brown">
              #{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </div>
          <Button onClick={handleClose} className="w-full">
            Kembali ke Beranda
          </Button>
        </div>
      </Modal>
    </div>
  )
}
