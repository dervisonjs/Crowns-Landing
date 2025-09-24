import React from "react";

export default function Hero() {
  return (
    <section className="py-20 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-crownGold">
        Crowns Entertainment 👑
      </h1>
      <p className="mt-4 text-lg max-w-2xl mx-auto text-gray-300">
        Liderando el futuro del iGaming de lujo
      </p>
      <div className="mt-6">
        <button className="px-6 py-3 bg-crownGold text-gray-900 rounded-lg font-semibold hover:opacity-90 transition">
          Conoce nuestros proyectos
        </button>
      </div>
    </section>
  );
}
