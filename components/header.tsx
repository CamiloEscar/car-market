'use client'

import { Menu, X, LayoutDashboard, Car, User, Home } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-slate-950/40 backdrop-blur-md border-b border-slate-800/30">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">

      <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">C</span>
        </div>
        <span className="font-bold text-xl hidden sm:inline text-slate-50">CarMarket</span>
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        <a href="/" className="text-slate-300 hover:text-blue-400 transition"><Home size={18} /></a>
        <a href="/#autos" className="flex text-slate-300 hover:text-blue-400 transition">
          <Car size={18}/> 
        </a>
        <Link href="/vendedores" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition font-medium">
          <User size={18} />
          <span>Vendedores</span>
        </Link>
      </nav>

      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden p-2 hover:bg-slate-800/60 rounded-lg transition text-slate-300"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

    </div>

    {isMenuOpen && (
      <nav className="md:hidden pb-4 flex flex-col gap-4">
        <a href="/" className="text-slate-300 hover:text-blue-400 transition">Inicio</a>
        <a href="/#autos" className="text-slate-300 hover:text-blue-400 transition">Autos</a>
        <Link href="/dashboard" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition font-medium">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </Link>
      </nav>
    )}

  </div>
</header>

  )
}
