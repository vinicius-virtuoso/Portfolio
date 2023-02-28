import { styled } from '@/styles'
import { bounce } from '@/styles/global'

export const SeparatorContainer = styled('div', {
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '$gray600',

  fontSize: '$xl',
  padding: '1rem 0',

  width: '100%',

  animation: `${bounce} 1s infinite`,

  '@bp3': {
    width: 'auto',
    bottom: 40,
    right: 10,
  },
})
