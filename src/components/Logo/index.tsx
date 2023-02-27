import React from 'react'
import { LogoContainer } from './styles'

import LogoImg from '@/assets/logo.svg'
import Image from 'next/image'

export const Logo = () => {
  return (
    <LogoContainer>
      <Image src={LogoImg} alt="logo" height={170} width={170} />
    </LogoContainer>
  )
}
