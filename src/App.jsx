import React from 'react'
import { Routes, Route } from 'react-router-dom'
import * as tf from '@tensorflow/tfjs'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Header from './components/Header'
import Footer from './components/Footer'

// Configuración global de TensorFlow.js
tf.ready().then(() => {
  console.log('TensorFlow.js está listo y configurado');
  console.log('Backend utilizado:', tf.getBackend());
  // Habilitar debug mode en desarrollo
  if (import.meta.env.DEV) {
    tf.enableDebugMode();
    console.log('Modo debug de TensorFlow.js activado');
  }
});

export default function App() {
  return (
    <div className="min-h-screen modern-mesh text-gray-100">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
