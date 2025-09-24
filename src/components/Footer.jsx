import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="bg-crownBlue text-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-start">
        <div>
          <div className="text-lg font-bold">Crowns Entertainment</div>
          <div className="mt-2 text-sm text-white/80">República Dominicana • info@crowns.com</div>
        </div>
        <nav className="mt-4 md:mt-0">
          <Link to="/" className="block text-white/90 hover:text-white">Inicio</Link>
          <Link to="/proyectos" className="block text-white/90 hover:text-white">Proyectos</Link>
          <Link to="/contacto" className="block text-white/90 hover:text-white">Contacto</Link>
        </nav>
      </div>
      <div className="text-center text-xs bg-black/10 py-3">© {new Date().getFullYear()} Crowns Entertainment. Todos los derechos reservados.</div>
    </footer>
  )
}