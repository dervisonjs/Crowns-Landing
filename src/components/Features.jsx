import React from "react";

const features = [
  {
    title: "Innovación tecnológica",
    desc: "Aplicamos tecnología avanzada para crear experiencias únicas.",
    icon: "💡",
  },
  {
    title: "Experiencia de lujo",
    desc: "Inspirados en la elegancia del Caribe con un estilo premium.",
    icon: "👑",
  },
  {
    title: "Expansión global",
    desc: "Una visión internacional con alcance y proyección.",
    icon: "🌍",
  },
  {
    title: "Integridad y cumplimiento",
    desc: "Operamos con transparencia y regulaciones internacionales.",
    icon: "🛡️",
  },
];

export default function Features() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-crownGold text-center">
          Nuestros Pilares
        </h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-gray-800/50 rounded-xl shadow-xl p-6 text-center hover:shadow-2xl transition border border-gray-700"
            >
              <div className="text-4xl">{f.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-crownGold">
                {f.title}
              </h3>
              <p className="mt-2 text-gray-300 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
