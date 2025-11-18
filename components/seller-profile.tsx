'use client'

import { Star, MapPin, Award } from 'lucide-react'
import { Seller } from '@/types/car'

interface SellerProfileProps {
  seller: Seller
}

export default function SellerProfile({ seller }: SellerProfileProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
      <div className="flex items-start gap-4">
        {/* Seller Avatar */}
        <div className="relative">
          {seller.foto ? (
            <img
              src={seller.foto || "/placeholder.svg"}
              alt={seller.nombre}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl">
              {seller.nombre.charAt(0)}
            </div>
          )}
          {seller.verificado && (
            <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white rounded-full p-1">
              <Award size={14} />
            </div>
          )}
        </div>

        {/* Seller Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold text-slate-50">{seller.nombre}</h3>
            {seller.verificado && (
              <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full font-medium">
                Verificado
              </span>
            )}
          </div>

          {seller.ubicacion && (
            <p className="text-sm text-slate-400 flex items-center gap-1 mb-3">
              <MapPin size={14} />
              {seller.ubicacion}
            </p>
          )}

          <div className="flex items-center gap-6 text-sm">
            {seller.rating !== undefined && (
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.round(seller.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'}
                    />
                  ))}
                </div>
                <span className="text-slate-400">{seller.rating}/5</span>
              </div>
            )}
            {seller.anuncios_activos !== undefined && (
              <span className="text-slate-400">
                {seller.anuncios_activos} anuncios activos
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
