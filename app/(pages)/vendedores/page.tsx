'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'

export default function VendedoresPage() {
  const [vendedores, setVendedores] = useState([])

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/sheet')
      const data = await res.json()

      // Filtrar vendedores únicos
      const vendedoresUnicos = []
      const nombresSet = new Set()

      data.forEach(row => {
        if (row.vendedor && !nombresSet.has(row.vendedor)) {
          nombresSet.add(row.vendedor)

          vendedoresUnicos.push({
            nombre: row.nombre,
            foto: row.foto,
            telefono: row.telefono,
            numero_whatsapp: row.numero_whatsapp,
            ubicacion: row.ubicacion,
            slug: row.vendedor
          })
        }
      })

      setVendedores(vendedoresUnicos)
    }

    load()
  }, [])

  return (
    <main className="min-h-screen bg-slate-950">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-50 mb-8 text-center">
          Vendedores disponibles
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {vendedores.map((vendedor, i) => (
            <Link
              key={i}
              href={`/vendedor/${vendedor.slug}`}
              className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center hover:bg-slate-700 transition"
            >
              <img
                src={vendedor.foto}
                alt={vendedor.nombre}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-slate-700"
              />

              <h2 className="text-xl font-bold text-slate-50">
                {vendedor.nombre}
              </h2>

              {vendedor.ubicacion && (
                <p className="text-slate-400 text-sm mt-1">
                  {vendedor.ubicacion}
                </p>
              )}

              <p className="text-green-400 text-sm mt-2">
                WhatsApp: {vendedor.numero_whatsapp || 'No disponible'}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  )
}
