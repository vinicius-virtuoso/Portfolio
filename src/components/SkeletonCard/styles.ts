import { styled } from '@/styles'

export const SkeletonCard = styled('div', {
  width: '100%',
  height: '100%',

  maxHeight: 180,
  minHeight: 180,
  borderRadius: 4,
  boxShadow: '0px 5px 10px 5px rgba(0, 0, 0, 0.1)',

  '@bp0': {
    maxHeight: 200,
    minHeight: 200,
  },
})
