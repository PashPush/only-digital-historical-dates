import { useContext, useMemo } from 'react'
import classNames from 'classnames'

import { EventsContext } from '@/app/providers/eventProvider'
import { PaginationIcon } from '@/shared/ui/icons'

import styles from './styles.module.scss'

export const PaginationYears = () => {
  const {
    onSelectEvents,
    currentEventsCount: activeEvents,
    amount,
    data,
    changeAmount
  } = useContext(EventsContext)

  const handlePaginationClick = (index: number) => {
    onSelectEvents(index)
  }

  const paginationItems = () => useMemo(() =>{
    return new Array(amount).fill(0).map((_, index) => {
      return (
        <span
          key={index}
          onClick={() => handlePaginationClick(index)}
          className={classNames(styles.bullet, { [styles.activeBullet]: activeEvents === index})}
        />)
    })
  }, [activeEvents, amount])


  return (
    <div className={styles.paginationWrapper}>
      <div className={styles.controls}>
        <button
          onClick={changeAmount}
          className={classNames(styles.control, styles.amount)}
          aria-label='Изменить количество временных отрезков'
          title="Количество временных отрезков">
          {amount === 6 ? '=2' : '+1'}
        </button>
        <div className={styles.counter}>
          0{activeEvents + 1}/0{amount}
        </div>
        <div className={styles.buttonsControl}>
          <button
            onClick={() => onSelectEvents(activeEvents - 1)}
            aria-label='Предыдущий временной отрезок'
            className={classNames(styles.control)}
            disabled={activeEvents === 0}>
            <PaginationIcon />
          </button>
          <button
            onClick={() => onSelectEvents(activeEvents + 1)}
            aria-label='Следующий временной отрезок'
            className={classNames(styles.control, styles.btnNext)}
            disabled={activeEvents === amount - 1}>
            <PaginationIcon />
          </button>
        </div>
      </div>
      <div className={styles.dots}>
        <div className={classNames(styles.pagination)}>
        {paginationItems()}
      </div>
      </div>

    </div>
  )
}
