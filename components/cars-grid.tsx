'use client'

import { useEffect, useState } from 'react'
import { useCarStore } from '@/hooks/use-car-store'
import { fetchCarsFromSheets } from '@/services/google-sheets'
import CarCard from './car-card'
import Filters from './filters'
import { Car } from '@/types/car'

export default function CarsGrid() {
  const [cars, setCars] = useState<Car[]>([])
  const [filteredCars, setFilteredCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { searchQuery, filters } = useCarStore()

  useEffect(() => {
    const loadCars = async () => {
      try {
        setLoading(true)
        const data = await fetchCarsFromSheets()
        setCars(data)
      } catch (err) {
        console.error('Error loading cars:', err)
        setError('No se pudieron cargar los autos. Verifica tu configuración de Google Sheets.')
      } finally {
        setLoading(false)
      }
    }

    loadCars()
  }, [])

  useEffect(() => {
    let filtered = [...cars]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(car =>
        car.marca.toLowerCase().includes(query) ||
        car.modelo.toLowerCase().includes(query) ||
        car.descripcion.toLowerCase().includes(query)
      )
    }

    // Brand filter
    if (filters.brand) {
      filtered = filtered.filter(car => car.marca === filters.brand)
    }

    // Year range filter
    if (filters.yearMin || filters.yearMax) {
      filtered = filtered.filter(car => {
        const year = parseInt(car.año)
        const min = filters.yearMin ? parseInt(filters.yearMin) : 0
        const max = filters.yearMax ? parseInt(filters.yearMax) : 9999
        return year >= min && year <= max
      })
    }

    // Price range filter
    if (filters.priceMin || filters.priceMax) {
      filtered = filtered.filter(car => {
        const price = parseFloat(car.precio)
        const min = filters.priceMin ? parseFloat(filters.priceMin) : 0
        const max = filters.priceMax ? parseFloat(filters.priceMax) : 999999999
        return price >= min && price <= max
      })
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.fecha_publicacion).getTime() - new Date(a.fecha_publicacion).getTime())

    setFilteredCars(filtered)
  }, [cars, searchQuery, filters])

  return (
    <section id="autos" className="py-12 md:py-16 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-50">Autos Disponibles</h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Sticky Filters - Fixed position on desktop */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 max-h-[calc(100vh-120px)] overflow-y-auto">
              <Filters availableBrands={Array.from(new Set(cars.map(c => c.marca)))} />
            </div>
          </div>

          {/* Cars Grid - Scrollable */}
          <div className="lg:col-span-4">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
              </div>
            ) : error ? (
              <div className="bg-red-900/20 border border-red-700 rounded-lg p-6 text-red-300">
                {error}
              </div>
            ) : filteredCars.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg text-slate-400">No se encontraron autos con esos criterios.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
