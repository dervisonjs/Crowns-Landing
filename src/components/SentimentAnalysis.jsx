import React from 'react';
import * as tf from '@tensorflow/tfjs';

// Tokenizador simple
const maxLength = 100; // Longitud máxima de secuencia
const vocab = new Map(); // Vocabulario

// Función para preprocesar el texto
const preprocessText = (text) => {
  // Limpieza básica
  text = text.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .trim();
  
  // Tokenización simple por palabras
  const tokens = text.split(/\s+/);
  
  // Convertir tokens a secuencia numérica y hacer padding
  const sequence = new Array(maxLength).fill(0);
  tokens.slice(0, maxLength).forEach((token, index) => {
    sequence[index] = vocab.has(token) ? vocab.get(token) : 1; // 1 para OOV (Out of Vocabulary)
  });
  
  return sequence;
};

export default function SentimentAnalysis() {
  const [model, setModel] = React.useState(null);
  const [input, setInput] = React.useState('');
  const [result, setResult] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    async function initialize() {
      try {
        console.log('Iniciando carga del modelo...');
        // Cargar el modelo
        const loadedModel = await tf.loadLayersModel('/models/sentiment/model.json');
        console.log('Modelo cargado:', loadedModel);
        console.log('Resumen del modelo:');
        loadedModel.summary();
        
        setModel(loadedModel);
        
        // Cargar vocabulario (esto es un ejemplo, deberías tener tu propio vocabulario)
        const commonWords = ['el', 'la', 'los', 'las', 'un', 'una', 'es', 'son', 'estar', 'tiene', 'bueno', 'malo', 'bien', 'mal'];
        commonWords.forEach((word, index) => vocab.set(word, index + 2)); // empezamos en 2 porque 0 es padding y 1 es OOV
        
        console.log('Vocabulario cargado:', [...vocab.entries()]);
        console.log('Inicialización completa');
      } catch (error) {
        console.error('Error en la inicialización:', error);
        console.error('Detalles del error:', error.message);
      }
    }
    initialize();
  }, []);

  const analyzeSentiment = async (text) => {
    if (!model) return;
    
    setLoading(true);
    try {
      // Preprocesar el texto
      const sequence = preprocessText(text);
      console.log('Secuencia procesada:', sequence);
      
      // Convertir a tensor
      const tensor = tf.tensor2d([sequence], [1, maxLength]);
      
      // Realizar la predicción
      const prediction = await model.predict(tensor);
      const sentimentScore = await prediction.data();
      
      // Interpretar el resultado
      const sentiment = sentimentScore[0] > 0.5 ? 'Positivo' : 'Negativo';
      const confidence = Math.abs(sentimentScore[0] - 0.5) * 2 * 100;
      
      setResult({
        sentiment,
        confidence: confidence.toFixed(2)
      });
      
      // Limpiar tensores
      tensor.dispose();
      prediction.dispose();
    } catch (error) {
      console.error('Error en el análisis:', error);
      setResult(null);
    }
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      analyzeSentiment(input);
    }
  };

  return (
    <div className="terminal-container bg-gray-800 text-gray-100 p-6 rounded-lg font-mono shadow-xl border border-gray-700">
      <div className="terminal-header mb-4">
        <span className="text-xl text-crownGold">Análisis de Sentimiento</span>
      </div>
      
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex space-x-2 items-center bg-gray-900 p-2 rounded">
          <span className="text-crownGold">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent outline-none border-none text-gray-100 placeholder-gray-500"
            placeholder="Escribe un texto para analizar..."
          />
        </div>
      </form>

      {loading && (
        <div className="text-crownGold animate-pulse">
          Analizando...
        </div>
      )}

      {result && (
        <div className="output mt-4 bg-gray-900 p-4 rounded">
          <div className="flex space-x-2 mb-2">
            <span className="text-gray-400">Sentimiento:</span>
            <span className={result.sentiment === 'Positivo' ? 'text-green-500' : 'text-red-500 font-medium'}>
              {result.sentiment}
            </span>
          </div>
          <div className="flex space-x-2">
            <span className="text-gray-400">Confianza:</span>
            <span className="text-crownGold">{result.confidence}%</span>
          </div>
        </div>
      )}
    </div>
  );
}