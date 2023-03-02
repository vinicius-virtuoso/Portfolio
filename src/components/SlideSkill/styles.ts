import { styled } from '@/styles'
import { SwiperSlide } from 'swiper/react'

export const WrapperSlide = styled('div', {
  width: '100%',
  overflow: 'hidden',
  opacity: 0.5,

  '.swiper': {
    width: '100%',
    height: 'auto',
  },
})

export const CardSkill = styled(SwiperSlide, {
  width: '100%',
  minWidth: 90,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 2,
  background: '$gray800',
  border: '1px dashed $gray800',
  borderRadius: 4,
  boxShadow: '0 0 2px 1px rgba(0,0,0,0.3)',

  '@bpHMax': {
    height: 70,
    padding: '1.2rem',
  },

  img: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    objectFit: 'contain',
    margin: '0 auto',

    width: 50,
    height: 30,
  },
})
