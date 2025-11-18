'use client'

import { ChevronLeft, ChevronRight, X, MessageCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

interface ImageGalleryProps {
  images: string[]
  carName: string
  onClose: () => void
  onContactClick: () => void
}

export default function ImageGallery({ images, carName, onClose, onContactClick }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const handleZoom = () => {
    if (isZoomed) {
      setZoomLevel(1)
      setIsZoomed(false)
    } else {
      setZoomLevel(2)
      setIsZoomed(true)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goToPrevious()
      if (e.key === 'ArrowRight') goToNext()
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center p-4">
      {/* Main Image with zoom */}
      <div className="relative w-full max-w-4xl cursor-zoom-in" onClick={handleZoom}>
        <div className="overflow-hidden rounded-lg max-h-[80vh] flex items-center justify-center bg-slate-900">
          <img
            src={images[currentIndex] || "/placeholder.svg"}
            alt={`${carName} - Imagen ${currentIndex + 1}`}
            className={`w-full h-auto max-h-[80vh] object-contain transition-transform duration-300 ${isZoomed ? 'scale-150' : 'scale-100'}`}
            style={isZoomed ? { cursor: 'zoom-out' } : {}}
          />
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            goToPrevious()
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-black rounded-full p-3 transition z-10"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            goToNext()
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-black rounded-full p-3 transition z-10"
          aria-label="Next image"
        >
          <ChevronRight size={24} />
        </button>

        {/* Image Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black bg-opacity-70 text-white px-4 py-2 rounded-full text-sm">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 text-black rounded-full p-2 transition z-10"
          aria-label="Close gallery"
        >
          <X size={24} />
        </button>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-10">
        <button
          onClick={onContactClick}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition font-medium shadow-lg"
        >
          <MessageCircle size={20} />
          Contactar por WhatsApp
        </button>
      </div>

      {/* Thumbnail Strip */}
      <div className="absolute bottom-24 left-0 right-0 flex justify-center gap-2 px-4 overflow-x-auto pb-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
              index === currentIndex ? 'border-white' : 'border-gray-600 opacity-60 hover:opacity-100'
            }`}
          >
            <img src={image || "/placeholder.svg"} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
