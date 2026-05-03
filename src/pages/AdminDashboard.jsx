import { useState } from 'react'
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { menuData } from '../data/menuData'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState(menuData)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Makanan',
    description: '',
  })

  const [orders] = useState([
    {
      id: 1,
      customer: 'Riska Putri',
      total: 78000,
      status: 'pending',
      items: 2,
    },
    {
      id: 2,
      customer: 'Budi Santoso',
      total: 125000,
      status: 'completed',
      items: 3,
    },
    {
      id: 3,
      customer: 'Siti Nurhaliza',
      total: 95000,
      status: 'processing',
      items: 2,
    },
  ])

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingId(product.id)
      setFormData({
        name: product.name,
        price: product.price,
        category: product.category,
        description: product.description,
      })
    } else {
      setEditingId(null)
      setFormData({ name: '', price: '', category: 'Makanan', description: '' })
    }
    setShowModal(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.description) {
      alert('Mohon isi semua field')
      return
    }

    if (editingId) {
      setProducts(products.map(p =>
        p.id === editingId
          ? { ...p, ...formData, price: parseInt(formData.price) }
          : p
      ))
    } else {
      setProducts([
        ...products,
        {
          id: Math.max(...products.map(p => p.id)) + 1,
          ...formData,
          price: parseInt(formData.price),
          image: 'https://via.placeholder.com/400',
          rating: 4.5,
        },
      ])
    }
    setShowModal(false)
  }

  const handleDelete = (id) => {
    if (window.confirm('Hapus produk ini?')) {
      setProducts(products.filter(p => p.id !== id))
    }
  }

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
    }
    const labels = {
      pending: 'Menunggu',
      processing: 'Diproses',
      completed: 'Selesai',
    }
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colors[status]}`}>
        {labels[status]}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading-lg mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Kelola produk dan pesanan</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-brown text-white shadow-soft'
                : 'bg-white text-brown hover:bg-cream'
            }`}
          >
            Kelola Produk
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-brown text-white shadow-soft'
                : 'bg-white text-brown hover:bg-cream'
            }`}
          >
            Kelola Pesanan
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <p className="text-gray-700">
                Total produk: <span className="font-bold">{products.length}</span>
              </p>
              <Button onClick={() => handleOpenModal()} size="md" className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Tambah Produk
              </Button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Nama
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Kategori
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Harga
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id} className="border-b border-gray-200 hover:bg-cream transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-medium text-brown">{product.name}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {product.category}
                      </td>
                      <td className="px-6 py-4 font-semibold text-green">
                        Rp {product.price.toLocaleString('id-ID')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleOpenModal(product)}
                            className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <p className="text-gray-700 mb-6">
              Total pesanan: <span className="font-bold">{orders.length}</span>
            </p>

            <div className="bg-white rounded-lg shadow overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Pelanggan
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Item
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Total
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brown">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} className="border-b border-gray-200 hover:bg-cream transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-medium text-brown">{order.customer}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {order.items} item
                      </td>
                      <td className="px-6 py-4 font-semibold text-green">
                        Rp {order.total.toLocaleString('id-ID')}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(order.status)}
                      </td>
                      <td className="px-6 py-4">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
                          <Eye className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? 'Edit Produk' : 'Tambah Produk'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-brown mb-2">
              Nama Produk
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              placeholder="Nama produk"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brown mb-2">
              Kategori
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="input-field"
            >
              <option>Makanan</option>
              <option>Minuman</option>
              <option>Snack</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-brown mb-2">
              Harga
            </label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="input-field"
              placeholder="Harga"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brown mb-2">
              Deskripsi
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field resize-none h-24"
              placeholder="Deskripsi produk"
            ></textarea>
          </div>

          <Button type="submit" className="w-full">
            {editingId ? 'Simpan Perubahan' : 'Tambah Produk'}
          </Button>
        </form>
      </Modal>
    </div>
  )
}
