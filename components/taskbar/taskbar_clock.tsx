'use client'

import { useEffect, useState } from 'react'

export default function TaskbarClock() {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })
  )

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-5/6 px-8 pointer-events-none flex items-center justify-center w95-border">
      {time}
    </div>
  )
}