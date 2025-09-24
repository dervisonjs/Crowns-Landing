import React from 'react'

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = React.useState(getTimeLeft())

  function getTimeLeft(){
    const t = +new Date(targetDate) - +new Date()
    if(t <= 0) return null
    const days = Math.floor(t / (1000*60*60*24))
    const hours = Math.floor((t / (1000*60*60)) % 24)
    const minutes = Math.floor((t / (1000*60)) % 60)
    const seconds = Math.floor((t/1000) % 60)
    return { days, hours, minutes, seconds }
  }

  React.useEffect(()=>{
    const id = setInterval(()=>{
      setTimeLeft(getTimeLeft())
    }, 1000)
    return ()=> clearInterval(id)
  }, [targetDate])

  if(!timeLeft) {
    return <div className="text-center py-8"><strong>Larimar Royale ha llegado</strong></div>
  }

  return (
    <div className="text-center py-6">
      <div className="text-lg font-medium mb-2">Muy pronto: Larimar Royale — Lo que viene es grande</div>
      <div className="inline-flex gap-3 bg-white/90 px-4 py-3 rounded-lg shadow">
        <TimeBlock label="Días" value={timeLeft.days} />
        <TimeBlock label="Horas" value={timeLeft.hours} />
        <TimeBlock label="Min" value={timeLeft.minutes} />
        <TimeBlock label="Seg" value={timeLeft.seconds} />
      </div>
    </div>
  )
}

function TimeBlock({label, value}){
  return (
    <div className="px-3 text-center">
      <div className="text-2xl font-semibold text-crownBlue">{String(value).padStart(2,'0')}</div>
      <div className="text-xs text-gray-600">{label}</div>
    </div>
  )
}