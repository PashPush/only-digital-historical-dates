import { useContext } from 'react'
import classNames from 'classnames'
import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import { EventsContext } from '@/app/providers/eventProvider'
import { SliderBtnIcon } from '@/shared/ui/icons'

import styles from './slider.module.scss'

export const Slider = () => {
  const { data, currentEventsCount } = useContext(EventsContext)
  const slides = data[currentEventsCount].list

  return (
    <div className={styles.sliderContainer}>
      <Swiper
        className={styles.mySwiper}
        wrapperClass={styles.wrapper}
        spaceBetween={25}
        initialSlide={0}
        grabCursor
        slidesPerView={2}
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: `.${styles.next}`,
          prevEl: `.${styles.prew}`,
        }}
        breakpoints={{
          1070: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
        }}>
        {slides.map((item, idx) => {
          return (
            <SwiperSlide key={idx} className={styles.mySlide}>
              <h2 className={styles.title}>{item.year}</h2>
              <p className={styles.description}>{item.event}</p>
            </SwiperSlide>
          )
        })}
      </Swiper>

      <button className={classNames(styles.control, styles.prew)}>
        <SliderBtnIcon />
      </button>
      <button className={classNames(styles.control, styles.next)}>
        <SliderBtnIcon />
      </button>
    </div>
  )
}
