import React from 'react'

export default function About(){
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="w-full aspect-video rounded-lg shadow-xl bg-gradient-to-br from-gray-800 to-crownGold flex items-center justify-center text-white border border-gray-700">
          <span className="text-lg">Imagen Crowns</span>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-crownGold">¿Quiénes somos?</h2>
          <p className="mt-4 text-gray-300">
            Crowns Entertainment es una empresa enfocada en crear marcas de iGaming de lujo, con tecnología avanzada y una experiencia caribeña inigualable.
          </p>
          <ul className="mt-4 space-y-2 text-gray-300">
            <li>✅ Branding exclusivo</li>
            <li>✅ Experiencia móvil y multicanal</li>
            <li>✅ Programa VIP</li>
            <li>✅ Afiliación y bonificaciones</li>
          </ul>
        </div>
      </div>
    </section>
  )
}