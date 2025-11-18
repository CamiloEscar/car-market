'use client'

import { useState } from 'react'
import { MessageCircle, Heart, ImageIcon } from 'lucide-react'
import { Car } from '@/types/car'
import ImageGallery from './image-gallery'
import { sendWhatsAppMessage } from '@/services/whatsapp'
import { useFavorites } from '@/hooks/use-favorites'
import CarDetailsModal from './car-details-modal'

interface CarCardProps {
  car: Car
}

export default function CarCard({ car }: CarCardProps) {
  const [showGallery, setShowGallery] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites()

  const handleWhatsApp = () => {
    sendWhatsAppMessage(car.numero_whatsapp, car.marca, car.modelo, car.año, car.precio)
  }

  const formattedPrice = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  }).format(parseFloat(car.precio))

  const formattedKm = new Intl.NumberFormat('es-AR').format(parseInt(car.kilometraje))

  return (
    <>
      <div className="car-card bg-slate-800 rounded-lg border border-slate-700 overflow-hidden hover:shadow-2xl hover:border-blue-600 transition-all duration-300">
        
        {/* Image */}
        <div 
          className="cursor-pointer relative aspect-video bg-slate-700 overflow-hidden group"
          onClick={() => setShowGallery(true)}
        >
          <img
            src={car.fotos[0] || "/placeholder.svg"}
            alt={`${car.marca} ${car.modelo}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {car.fotos.length > 1 && (
            <div className="absolute top-3 right-3 bg-blue-600 text-white px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
              <ImageIcon size={14} />
              +{car.fotos.length - 1}
            </div>
          )}

          {/* Favorite */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              toggleFavorite(car.id)
            }}
            className="absolute top-3 left-3 bg-slate-900/80 hover:bg-slate-800 text-slate-100 p-2 rounded-lg transition-all shadow-lg backdrop-blur-sm z-20"
          >
            <Heart size={18} fill={isLoaded && isFavorite(car.id) ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">

          {/* Title */}
          <div className="mb-2.5">
            <h3 className="text-base font-semibold text-slate-50 line-clamp-1">
              {car.marca} {car.modelo}
            </h3>
            <p className="text-xs text-slate-400">
              {car.año} • {formattedKm} km
            </p>
          </div>

          {/* Quick Specs */}
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 mb-3">
            {car.combustible && (
              <p className="bg-slate-700/40 p-2 rounded-md">⛽ {car.combustible}</p>
            )}
            {car.motor && (
              <p className="bg-slate-700/40 p-2 rounded-md">🔧 {car.motor}</p>
            )}
            {car.transmision && (
              <p className="bg-slate-700/40 p-2 rounded-md">⚙️ {car.transmision}</p>
            )}
            {car.color && (
              <p className="bg-slate-700/40 p-2 rounded-md">🎨 {car.color}</p>
            )}
          </div>

          {/* Description */}
          {car.descripcion && (
            <div className="bg-slate-700/30 p-2 rounded-md text-xs mb-4">
              <p className="text-slate-400">Descripción:</p>
              <p className="text-slate-200 line-clamp-3">
                {car.descripcion}
              </p>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Precio</p>
              <p className="text-xl font-bold text-blue-400">{formattedPrice}</p>
            </div>

            <button
              onClick={() => setShowDetails(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all shadow-lg hover:shadow-xl"
            >
              Ver Detalles
            </button>
          </div>
        </div>
      </div>

      {/* Gallery */}
      {showGallery && (
        <ImageGallery
          images={car.fotos}
          carName={`${car.marca} ${car.modelo}`}
          onClose={() => setShowGallery(false)}
          onContactClick={() => handleWhatsApp()}
        />
      )}

      {/* Modal */}
      {showDetails && (
        <CarDetailsModal
          car={car}
          onClose={() => setShowDetails(false)}
          onContact={() => {
            handleWhatsApp()
            setShowDetails(false)
          }}
        />
      )}
    </>
  )
}
