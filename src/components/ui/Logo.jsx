import React from 'react'
import sidelogo from '../../assets/logo.png'
import Image from 'next/image'
import Link from 'next/link'

function Logo() {
  return (
    <Link href={'/'}>
      <Image className='w-14' src={sidelogo} alt="" />
    </Link>
  )
}

export default Logo