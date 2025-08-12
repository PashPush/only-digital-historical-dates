import { CarouselMenu } from '@/entities/carouselMenu'
import { EventsInfoMobile } from '@/entities/eventsInfoMobile'
import { TimePeriod } from '@/entities/timePeriod'

import styles from './styles.module.scss'

export const AnimateMenu = () => {
  return (
    <div className={styles.animateMenu}>
      <CarouselMenu />
      <TimePeriod />
      <EventsInfoMobile />
    </div>
  )
}
