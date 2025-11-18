'use client'

import { useCarStore } from '@/hooks/use-car-store'
import { X } from 'lucide-react'
import { useState } from 'react'

interface FiltersProps {
  availableBrands: string[]
}

export default function Filters({ availableBrands }: FiltersProps) {
  const { filters, setFilters, clearFilters } = useCarStore()
  const [isOpen, setIsOpen] = useState(false)

  const handleBrandChange = (brand: string) => {
    setFilters({ ...filters, brand: filters.brand === brand ? '' : brand })
  }

  const handleYearMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, yearMin: e.target.value })
  }

  const handleYearMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, yearMax: e.target.value })
  }

  const handlePriceMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, priceMin: e.target.value })
  }

  const handlePriceMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, priceMax: e.target.value })
  }

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden w-full flex items-center justify-center gap-2 bg-blue-600 text-white rounded px-4 py-2.5 mb-4 hover:bg-blue-700 transition text-sm font-medium"
      >
        <span>Filtros</span>
      </button>

      {/* Desktop filters - Dark theme */}
      <div className="hidden lg:block bg-slate-800 rounded-lg border border-slate-700 p-6 space-y-6">
        {/* Brand Filter */}
        <div>
          <h4 className="font-semibold text-slate-50 mb-3 text-sm uppercase tracking-wide">Marca</h4>
          <div className="space-y-2.5">
            {availableBrands.sort().map((brand) => (
              <label key={brand} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-100 transition">
                <input
                  type="checkbox"
                  checked={filters.brand === brand}
                  onChange={() => handleBrandChange(brand)}
                  className="w-4 h-4 rounded border-slate-600 cursor-pointer accent-blue-600 bg-slate-700"
                />
                <span className="text-sm text-slate-300">{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Year Filter */}
        <div>
          <h4 className="font-semibold text-slate-50 mb-3 text-sm uppercase tracking-wide">Año</h4>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Mín"
              value={filters.yearMin}
              onChange={handleYearMinChange}
              className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
            />
            <input
              type="number"
              placeholder="Máx"
              value={filters.yearMax}
              onChange={handleYearMaxChange}
              className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
            />
          </div>
        </div>

        {/* Price Filter */}
        <div>
          <h4 className="font-semibold text-slate-50 mb-3 text-sm uppercase tracking-wide">Precio</h4>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Mín"
              value={filters.priceMin}
              onChange={handlePriceMinChange}
              className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
            />
            <input
              type="number"
              placeholder="Máx"
              value={filters.priceMax}
              onChange={handlePriceMaxChange}
              className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
            />
          </div>
        </div>

        {/* Clear Filters Button */}
        <button
          onClick={clearFilters}
          className="w-full text-slate-300 hover:text-slate-100 border border-slate-600 hover:border-slate-500 py-2 rounded transition font-medium text-sm"
        >
          Limpiar Filtros
        </button>
      </div>

      {/* Mobile modal */}
      <div
        className={`fixed lg:hidden inset-0 bg-black/40 z-40 ${isOpen ? 'block' : 'hidden'}`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className="bg-slate-800 rounded-t-2xl p-6 h-2/3 overflow-y-auto fixed bottom-0 left-0 right-0 w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-50">Filtros</h3>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-200">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-slate-50 mb-3 text-sm uppercase">Marca</h4>
              <div className="space-y-2.5">
                {availableBrands.sort().map((brand) => (
                  <label key={brand} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.brand === brand}
                      onChange={() => handleBrandChange(brand)}
                      className="w-4 h-4 rounded border-slate-600 cursor-pointer accent-blue-600 bg-slate-700"
                    />
                    <span className="text-sm text-slate-300">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-50 mb-3 text-sm uppercase">Año</h4>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Mín"
                  value={filters.yearMin}
                  onChange={handleYearMinChange}
                  className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
                />
                <input
                  type="number"
                  placeholder="Máx"
                  value={filters.yearMax}
                  onChange={handleYearMaxChange}
                  className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
                />
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-50 mb-3 text-sm uppercase">Precio</h4>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Mín"
                  value={filters.priceMin}
                  onChange={handlePriceMinChange}
                  className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
                />
                <input
                  type="number"
                  placeholder="Máx"
                  value={filters.priceMax}
                  onChange={handlePriceMaxChange}
                  className="w-1/2 px-3 py-2 border border-slate-600 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 bg-slate-700 text-slate-50"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded transition font-medium text-sm"
            >
              Aplicar Filtros
            </button>
            <button
              onClick={() => {
                clearFilters()
                setIsOpen(false)
              }}
              className="w-full text-slate-300 hover:text-slate-100 border border-slate-600 py-2.5 rounded transition font-medium text-sm"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
