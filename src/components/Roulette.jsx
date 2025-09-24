import React, { useRef, useEffect } from 'react'

export default function Roulette(){
  const ref = useRef()
  useEffect(()=>{
    const el = ref.current
    if(!el) return

    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          el.style.transition = 'transform 2s cubic-bezier(.2,.8,.2,1)'
          el.style.transform = 'rotate(360deg)'
        } else {
          el.style.transition = 'transform 1s'
          el.style.transform = 'rotate(0deg)'
        }
      })
    }, { threshold: 0.4 })
    obs.observe(el)
    return ()=> obs.disconnect()
  },[])

  return (
    <div className="flex justify-center py-12">
      <div ref={ref} aria-hidden="true" className="w-44 h-44 rounded-full border-8 border-crownGold flex items-center justify-center shadow-lg bg-white">
        <div className="text-crownBlue font-bold">RU /LETTE</div>
      </div>
    </div>
  )
}