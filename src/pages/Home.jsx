import React from 'react'
import Hero from '../components/Hero'
import Features from '../components/Features'
import About from '../components/About'
import Roulette from '../components/Roulette'

export default function Home(){
  return (
    <div>
      <Hero />
      <main>
        <Features />
        <Roulette />
        <About />
      </main>
    </div>
  )
}