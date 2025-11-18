'use client'

import { X } from 'lucide-react'
import { Car } from '@/types/car'
import SellerProfile from './seller-profile'

interface CarDetailsModalProps {
  car: Car
  onClose: () => void
  onContact: () => void
}

export default function CarDetailsModal({ car, onClose, onContact }: CarDetailsModalProps) {
  const details = [
    { label: 'Año', value: car.año },
    { label: 'Kilometraje', value: `${parseInt(car.kilometraje).toLocaleString('es-AR')} km` },
    { label: 'Combustible', value: car.combustible },
    { label: 'Color', value: car.color },
    { label: 'Transmisión', value: car.transmision },
    { label: 'Motor', value: car.motor },
  ].filter(d => d.value)

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg z-10"
        >
          <X size={20} />
        </button>

        <div className="p-6">
          {/* Header */}
          <h2 className="text-2xl font-bold text-slate-50 mb-6">
            {car.marca} {car.modelo}
          </h2>

          {/* Seller Profile */}
          {car.vendedor && <SellerProfile seller={car.vendedor} />}

          {/* Price */}
          <div className="mb-6 p-4 bg-slate-800 rounded-lg">
            <p className="text-slate-400 text-sm mb-1">Precio</p>
            <p className="text-3xl font-bold text-blue-400">
              ${parseFloat(car.precio).toLocaleString('es-AR')}
            </p>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-50 mb-3">Descripción</h3>
            <p className="text-slate-300 leading-relaxed">{car.descripcion}</p>
          </div>

          {/* Details Grid */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-50 mb-3">Especificaciones</h3>
            <div className="grid grid-cols-2 gap-4">
              {details.map((detail, idx) => (
                <div key={idx} className="bg-slate-800 p-3 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">{detail.label}</p>
                  <p className="text-sm font-medium text-slate-50">{detail.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Button */}
          <button
            onClick={onContact}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Contactar por WhatsApp
          </button>
        </div>
      </div>
    </div>
  )
}
