import { Link } from 'react-router-dom'
import { ShoppingCart, Menu, X, User, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { getCartCount, user, setUser } = useCart()

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-soft">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brown rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="hidden sm:inline font-heading font-bold text-brown text-xl">
              EatCozy
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-brown hover:text-green transition-colors">
              Beranda
            </Link>
            <Link to="/menu" className="text-brown hover:text-green transition-colors">
              Menu
            </Link>
            <div className="flex items-center gap-4">
              <Link
                to="/cart"
                className="relative p-2 hover:bg-cream rounded-lg transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-brown" />
                {getCartCount() > 0 && (
                  <span className="absolute top-0 right-0 bg-green text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </Link>
              {user ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-brown font-semibold">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="p-2 hover:bg-cream rounded-lg transition-colors"
                  >
                    <LogOut className="w-5 h-5 text-brown" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="p-2 hover:bg-cream rounded-lg transition-colors"
                >
                  <User className="w-6 h-6 text-brown" />
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-brown" />
              {getCartCount() > 0 && (
                <span className="absolute top-0 right-0 bg-green text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-cream rounded-lg transition-colors"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-brown" />
              ) : (
                <Menu className="w-6 h-6 text-brown" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <Link
              to="/"
              className="block px-4 py-2 text-brown hover:bg-cream rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Beranda
            </Link>
            <Link
              to="/menu"
              className="block px-4 py-2 text-brown hover:bg-cream rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Menu
            </Link>
            {user ? (
              <>
                <div className="px-4 py-2 text-sm text-brown font-semibold">
                  {user.name}
                </div>
                <button
                  onClick={() => {
                    handleLogout()
                    setIsOpen(false)
                  }}
                  className="block w-full text-left px-4 py-2 text-brown hover:bg-cream rounded-lg transition-colors"
                >
                  Keluar
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="block px-4 py-2 text-brown hover:bg-cream rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Masuk / Daftar
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
