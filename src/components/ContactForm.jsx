import React from 'react'
import * as tf from '@tensorflow/tfjs'

export default function ContactForm({ onSent }) {
  const [form, setForm] = React.useState({name:'', email:'', message:'', interest:[]})
  const [errors, setErrors] = React.useState({})
  const [sending, setSending] = React.useState(false)
  const [sentiment, setSentiment] = React.useState(null)
  const [model, setModel] = React.useState(null)

  React.useEffect(() => {
    async function loadModel() {
      try {
        const loadedModel = await tf.loadLayersModel('/models/sentiment/model.json')
        setModel(loadedModel)
      } catch (error) {
        console.error('Error cargando el modelo:', error)
      }
    }
    loadModel()
  }, [])

  function validate(){
    const e = {}
    if(!form.name.trim()) e.name = 'Ingresa tu nombre'
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido'
    if(!form.message.trim()) e.message = 'Escribe un mensaje'
    return e
  }

  async function preprocessText(text) {
    // Limpieza básica del texto
    const cleaned = text.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    
    // Tokenización simple
    const words = cleaned.split(' ')
    
    // Padding/truncating a longitud fija
    const maxLen = 100
    const sequence = new Array(maxLen).fill(0)
    
    // Vocabulario simple basado en caracteres (para demo)
    const vocab = 'abcdefghijklmnñopqrstuvwxyz0123456789'.split('')
    
    words.forEach((word, idx) => {
      if (idx < maxLen) {
        // Convertir palabra a valor numérico
        sequence[idx] = word.split('').reduce((acc, char) => {
          return acc + (vocab.indexOf(char) + 1)
        }, 0) / word.length
      }
    })
    
    return sequence
  }

  async function analyzeSentiment(text) {
    if (!model) {
      // Fallback al método simple si el modelo no está cargado
      const neg = ['malo','problema','no','odio','nunca']
      const pos = ['excelente','me encanta','bueno','genial','amor','quiero']
      const t = text.toLowerCase()
      let score = 0
      for(const w of pos) if(t.includes(w)) score++
      for(const w of neg) if(t.includes(w)) score--
      if(score > 0) return 'positivo'
      if(score < 0) return 'negativo'
      return 'neutral'
    }

    try {
      // Preprocesar texto
      const sequence = await preprocessText(text)
      
      // Convertir a tensor y hacer predicción
      const tensorInput = tf.tensor2d([sequence])
      
      // Usar tidy para limpieza automática de tensores
      const result = tf.tidy(() => {
        const prediction = model.predict(tensorInput)
        // Convertir a probabilities con softmax
        return tf.softmax(prediction)
      })
      
      // Obtener probabilidades
      const probs = await result.data()
      
      // Limpiar tensores
      tensorInput.dispose()
      result.dispose()

      // Interpretar resultado
      const sentiments = ['negativo', 'neutral', 'positivo']
      const sentimentIndex = probs.indexOf(Math.max(...probs))
      
      // Retornar sentimiento con confianza
      return sentiments[sentimentIndex]
    } catch (error) {
      console.error('Error en análisis de sentimiento:', error)
      return 'neutral'
    }
  }

  async function handleSubmit(e){
    e.preventDefault()
    const eErr = validate()
    setErrors(eErr)
    if(Object.keys(eErr).length) return

    try {
      setSending(true)
      // Analizar sentimiento
      const s = await analyzeSentiment(form.message)
      setSentiment(s)

      // Simular envío
      await new Promise(r=>setTimeout(r, 900))
      
      setForm({name:'', email:'', message:'', interest:[]})
      onSent && onSent()
    } catch (error) {
      console.error('Error en el envío:', error)
      alert('Hubo un error al procesar tu mensaje. Por favor, intenta nuevamente.')
    } finally {
      setSending(false)
    }
  }

  function toggleInterest(val){
    setForm(prev=>{
      const has = prev.interest.includes(val)
      return { ...prev, interest: has ? prev.interest.filter(i=>i!==val) : [...prev.interest, val] }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <label className="block">
        <span className="text-sm font-medium">Nombre</span>
        <input className="mt-1 block w-full rounded-md border px-3 py-2" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
        {errors.name && <div className="text-xs text-red-500 mt-1">{errors.name}</div>}
      </label>

      <label className="block mt-4">
        <span className="text-sm font-medium">Email</span>
        <input type="email" className="mt-1 block w-full rounded-md border px-3 py-2" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
        {errors.email && <div className="text-xs text-red-500 mt-1">{errors.email}</div>}
      </label>

      <label className="block mt-4">
        <span className="text-sm font-medium">Mensaje</span>
        <textarea className="mt-1 block w-full rounded-md border px-3 py-2" rows="4" value={form.message} onChange={e=>setForm({...form, message: e.target.value})} />
        {errors.message && <div className="text-xs text-red-500 mt-1">{errors.message}</div>}
      </label>

      <fieldset className="mt-4">
        <legend className="text-sm font-medium">¿Estás interesado en…?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {['Inversión','Programa de afiliados','Acceso anticipado','Otro'].map(opt=>(
            <button type="button" key={opt} onClick={()=>toggleInterest(opt)} className={`px-3 py-1 border rounded ${form.interest.includes(opt)? 'bg-crownBlue text-white':'bg-white text-gray-800'}`}>{opt}</button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex items-center justify-between">
        <div>
          <button type="submit" disabled={sending} className="px-4 py-2 rounded-lg bg-crownBlue text-white hover:opacity-90 transition">
            {sending ? 'Enviando...' : 'Enviar / Join Early Access'}
          </button>
        </div>
        {sentiment && <div className="text-sm text-gray-600">Tono detectado: <strong className="capitalize">{sentiment}</strong></div>}
      </div>
    </form>
  )
}