import { globalCss, styled } from '.'

export const GlobaStyles = globalCss({
  '*': {
    margin: 0,
    padding: 0,
    boxSizing: 'border-box',
  },
  body: {
    '-webkit-font-smoothing': 'antialiased',
    backgroundColor: '$gray900',
    color: '$gray100',
    height: 2000,
  },
  'body, input,textarea,button': {
    '-webkit-font-smoothing': 'antialiased',
  },
})

export const ContainerProject = styled('main', {
  width: '100%',
  height: '100%',
  paddingTop: '3.5rem',

  '@bpMax': {
    paddingTop: '5.5rem',
  },

  '@bp2': {
    paddingTop: 0,
  },
})
