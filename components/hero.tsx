'use client'

import { Search } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useCarStore } from '@/hooks/use-car-store'

export default function Hero() {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { setSearchQuery } = useCarStore()

  const heroImages = [
    'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 600%22%3E%3Crect fill=%22%23ffffff%22 width=%221200%22 height=%22600%22/%3E%3C/svg%3E")',
    'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 600%22%3E%3Crect fill=%22%23fafafa%22 width=%221200%22 height=%22600%22/%3E%3C/svg%3E")',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % 2)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchQuery(searchTerm)
    document.getElementById('autos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-background relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
      <div className="hero-blur">
        <div className="hero-blur-element w-96 h-96 -top-20 -left-20 bg-blue-600/10"></div>
        <div className="hero-blur-element w-96 h-96 -bottom-20 -right-20 bg-blue-500/5"></div>
      </div>

      <div className="hero-content">
        <div className="safe-max-w">
          {/* Hero Text - Updated for individual sellers */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-3 leading-tight">
              Vende tu auto de forma fácil
            </h1>
            <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
              Conexión directa entre vendedores y compradores. Sin comisiones, sin intermediarios. Máxima visibilidad para tu vehículo.
            </p>
          </div>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
            <div className="relative group">
              <div className="relative bg-slate-800 rounded-lg border border-slate-700 shadow-lg flex items-center hover:border-slate-600 transition">
                <input
                  type="text"
                  placeholder="Buscar marca, modelo, año..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-6 py-3.5 bg-slate-800 text-slate-50 placeholder-slate-400 rounded-l-lg border-0 focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-r-lg border-0 transition shadow-lg"
                >
                  <Search size={20} />
                </button>
              </div>
            </div>
          </form>

          {/* Stats section - Updated for dark theme */}
          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto text-center text-slate-300 text-sm">
            <div>
              <p className="text-xl md:text-2xl font-bold text-blue-400 mb-0.5">0%</p>
              <p>Comisión</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-blue-400 mb-0.5">24/7</p>
              <p>Tu tienda</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-blue-400 mb-0.5">∞</p>
              <p>Alcance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
