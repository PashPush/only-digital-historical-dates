import { useContext } from 'react'

import { EventsContext } from '@/app/providers/eventProvider'

import styles from './styles.module.scss'

export const EventsInfoMobile = () => {
  const { data, currentEventsCount } = useContext(EventsContext)

  return (
    <div className={styles.eventsInfo}>
      {data[currentEventsCount].type}
    </div>
  )
}
