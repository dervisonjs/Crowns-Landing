import React from "react";
import Countdown from "../components/Countdown";
import SentimentAnalysis from "../components/SentimentAnalysis";

export default function Projects() {
  // Cambia esta fecha al lanzamiento oficial
  const launchDate = "2025-12-01T00:00:00";

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-crownGold">Proyectos Destacados</h1>
      <p className="mt-2 text-gray-300">
        Estos son algunos de los proyectos que impulsamos desde Crowns
        Entertainment.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card Larimar Royale */}
        <div className="bg-gray-800/50 rounded-xl shadow-xl p-6 hover:shadow-2xl transition border border-gray-700">
          <h2 className="text-xl font-semibold text-crownGold">Larimar Royale</h2>
          <p className="mt-2 text-gray-300">
            Casino online de lujo inspirado en el Caribe. Respaldado por BetConstruct.
          </p>
          <button className="mt-4 px-4 py-2 bg-crownGold text-gray-900 rounded-lg font-medium hover:opacity-90 transition">
            Más info
          </button>
        </div>

        {/* Otro proyecto (placeholder) */}
        <div className="bg-gray-800/50 rounded-xl shadow-xl p-6 hover:shadow-2xl transition border border-gray-700">
          <h2 className="text-xl font-semibold text-crownGold">Proyecto B</h2>
          <p className="mt-2 text-gray-300">
            Más proyectos próximamente...
          </p>
          <button className="mt-4 px-4 py-2 bg-crownGold text-gray-900 rounded-lg font-medium hover:opacity-90 transition">
            Próximamente
          </button>
        </div>

        {/* Terminal de Análisis de Sentimiento */}
        <div className="col-span-1 md:col-span-2 mt-8">
          <h2 className="text-xl font-semibold text-crownBlue mb-4">Terminal de Análisis de Sentimiento</h2>
          <SentimentAnalysis />
        </div>
      </div>

      {/* Countdown */}
      <div className="mt-12">
        <Countdown targetDate={launchDate} />
      </div>
    </div>
  );
}
