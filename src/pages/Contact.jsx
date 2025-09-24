import React from "react";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-crownBlue">Conéctate con nosotros</h1>
      <p className="mt-3 text-gray-700">
        Déjanos tus datos y te contactaremos antes del lanzamiento oficial.
      </p>

      <div className="mt-8">
        <ContactForm onSent={() => alert("Gracias, te contactaremos pronto 👑")} />
      </div>
    </div>
  );
}
