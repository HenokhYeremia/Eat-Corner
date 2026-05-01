import { Plus, Minus } from 'lucide-react'

export default function QuantitySelector({ quantity, onChange }) {
  return (
    <div className="flex items-center gap-3 bg-cream rounded-lg p-2 w-fit">
      <button
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className="p-1 hover:bg-white rounded-lg transition-colors"
      >
        <Minus className="w-5 h-5 text-brown" />
      </button>
      <span className="w-8 text-center font-semibold text-brown">
        {quantity}
      </span>
      <button
        onClick={() => onChange(quantity + 1)}
        className="p-1 hover:bg-white rounded-lg transition-colors"
      >
        <Plus className="w-5 h-5 text-brown" />
      </button>
    </div>
  )
}
