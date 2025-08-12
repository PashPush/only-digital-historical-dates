import { useContext, useState } from 'react'

import { EventsContext } from '@/app/providers/eventProvider'
import { CarouselItem } from '@/entities/carouselItem/view'

import styles from './menu.module.scss'

export const CarouselMenu = () => {
  const { deg, data, amount } = useContext(EventsContext)

  return (
    <div className={styles.carouselMenuWrapper}>
      <div
        className={styles.carouselMenu}
        style={{ transform: `rotate(${deg}deg)` }}>
        {data.slice(0, amount).map((_, index) => (
          <CarouselItem key={index} index={index} />
        ))}
      </div>
    </div>
  )
}
