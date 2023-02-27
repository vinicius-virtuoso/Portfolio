import { globalCss } from '.'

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
  },
  'body, input,textarea,button': {
    '-webkit-font-smoothing': 'antialiased',
  },
})
