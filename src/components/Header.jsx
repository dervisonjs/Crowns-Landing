import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="glass-effect sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-white">Crowns Entertainment</Link>
        <nav className="hidden md:flex gap-6 items-center text-white/90">
          <Link to="/" className="hover:text-crownGold transition">Inicio</Link>
          <Link to="/proyectos" className="hover:text-crownGold transition">Proyectos</Link>
          <Link to="/contacto" className="hover:text-crownGold transition">Contacto</Link>
          <a href="#!" className="ml-2 px-4 py-2 rounded-md border border-crownGold text-crownGold hover:bg-crownGold hover:text-crownBlue transition">Únete a la lista VIP</a>
        </nav>

        {/* Mobile menu toggle (simple) */}
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}

function MobileMenu(){
  const [open, setOpen] = React.useState(false)
  return (
    <div>
      <button aria-label="Abrir menú" onClick={()=>setOpen(!open)} className="p-2 rounded-md border">
        ☰
      </button>
      {open && (
        <div className="absolute right-4 mt-2 bg-white shadow-lg rounded-md p-4 w-48">
          <Link to="/" className="block py-2" onClick={()=>setOpen(false)}>Inicio</Link>
          <Link to="/proyectos" className="block py-2" onClick={()=>setOpen(false)}>Proyectos</Link>
          <Link to="/contacto" className="block py-2" onClick={()=>setOpen(false)}>Contacto</Link>
        </div>
      )}
    </div>
  )
}