import { useEffect, useState } from 'react'

export const useDeg = (eventCount: number, amount: number) => {
  const [deg, setDeg] = useState(-60)

  useEffect(() => {
    const gap = 360 / amount
    const targetAngle = -1 * gap * eventCount - 60
    setDeg(targetAngle)
  }, [eventCount])

  return [deg]
}
