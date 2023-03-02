import { styled } from '@/styles'

export const SkillsContainer = styled('div', {
  height: '100%',
  width: '100%',

  '@bp3': {
    height: 'calc(100vh - 4rem)',
    overflow: 'hidden',
  },
})

export const FlexContainer = styled('div', {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',

  padding: '0 1rem 1rem 1rem',

  ul: {
    width: '55%',
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 8,
    padding: '1rem',
    overflow: 'auto',
    maxHeight: 320,
    boxShadow: '20px 0px 10px 5px #121214',
    zIndex: 60,

    '@bp0': {
      maxHeight: 550,
      padding: '1rem 1.5rem',
    },

    '@bp3': {
      width: '100%',
      maxHeight: '100%',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: 8,
      placeContent: 'space-between',
      minHeight: 400,
    },
    '@bpHMax': {
      gap: 16,
      width: '100%',
      maxHeight: 700,
      padding: '1rem 2rem',
      gridTemplateColumns: 'repeat(2,1fr)',
    },

    li: {
      fontSize: '$xss',

      '@bp3': {
        fontSize: '$base',
      },
      '@bpHMax': {
        fontSize: '$lg',
      },
    },
  },
  '@bp3': {
    flexDirection: 'column',
  },

  '> div': {
    width: '45%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'column',
    gap: '.5rem',
    overflow: 'hidden',
    maxHeight: 310,

    '&.slide-desktop': {
      display: 'none',
    },

    '@bp0': {
      maxHeight: 550,
    },
    '@bp3': {
      maxHeight: '100%',
      width: '100%',
      boxShadow: 'inset 20px 0px 10px 5px #121214',
      borderRadius: 8,
      paddingTop: '5rem',

      '&.slide-mobile': {
        display: 'none',
      },
      '&.slide-desktop': {
        display: 'flex',
      },
    },
    '@bpHMax': {
      width: '100%',
      maxHeight: 550,
      paddingTop: '5rem',

      '&.slide-mobile': {
        width: '30%',
        display: 'flex',
      },
    },
  },
})

export const CardSkill = styled('div', {
  width: '100%',
  height: 40,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 8,
  background: '$gray800',
  border: '1px dashed $gray800',
  borderRadius: 4,

  '@bpHMax': {
    height: 70,
    padding: '1.2rem',
  },

  img: {
    display: 'block',
    width: '100%',
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  },
})
