import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import { useCart } from '../context/CartContext'
import { Mail, Lock, User } from 'lucide-react'

export default function LoginRegister() {
  const navigate = useNavigate()
  const { setUser } = useCart()
  const [mode, setMode] = useState('login')

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  })

  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleLoginChange = (e) => {
    const { name, value } = e.target
    setLoginForm(prev => ({ ...prev, [name]: value }))
  }

  const handleRegisterChange = (e) => {
    const { name, value } = e.target
    setRegisterForm(prev => ({ ...prev, [name]: value }))
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (!loginForm.email || !loginForm.password) {
      alert('Mohon isi semua field')
      return
    }
    setUser({
      name: 'User',
      email: loginForm.email,
    })
    navigate('/')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      alert('Mohon isi semua field')
      return
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      alert('Password tidak cocok')
      return
    }
    setUser({
      name: registerForm.name,
      email: registerForm.email,
    })
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-white py-12 flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        <div className="card-rounded p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brown rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-heading font-bold text-2xl">E</span>
            </div>
            <h1 className="heading-lg mb-2">EatCozy Corner</h1>
            <p className="text-gray-600">
              {mode === 'login' ? 'Masuk ke akun Anda' : 'Buat akun baru'}
            </p>
          </div>

          {/* Tab Toggle */}
          <div className="flex gap-2 mb-8 bg-cream rounded-lg p-1">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all duration-300 ${
                mode === 'login'
                  ? 'bg-brown text-white'
                  : 'text-brown hover:text-opacity-70'
              }`}
            >
              Masuk
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all duration-300 ${
                mode === 'register'
                  ? 'bg-brown text-white'
                  : 'text-brown hover:text-opacity-70'
              }`}
            >
              Daftar
            </button>
          </div>

          {/* Login Form */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-brown mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={loginForm.email}
                    onChange={handleLoginChange}
                    placeholder="nama@email.com"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brown mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={loginForm.password}
                    onChange={handleLoginChange}
                    placeholder="••••••••"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Masuk
              </Button>
            </form>
          )}

          {/* Register Form */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-brown mb-2">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={registerForm.name}
                    onChange={handleRegisterChange}
                    placeholder="Masukkan nama lengkap"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brown mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={registerForm.email}
                    onChange={handleRegisterChange}
                    placeholder="nama@email.com"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brown mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={registerForm.password}
                    onChange={handleRegisterChange}
                    placeholder="••••••••"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brown mb-2">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={registerForm.confirmPassword}
                    onChange={handleRegisterChange}
                    placeholder="••••••••"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Daftar
              </Button>
            </form>
          )}

          {/* Footer */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Dengan melanjutkan, Anda menerima{' '}
            <span className="text-brown font-semibold cursor-pointer hover:text-green">
              Syarat & Ketentuan
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
