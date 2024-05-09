import { OfferBanner } from '@Image/index'
import Image from 'next/image'
import React from 'react'

const OffersPage = () => {
  return (
    <div>
        <Image src={OfferBanner} alt='Offer Banner' width={0} height={0} className='w-full' />
    </div>
  )
}

export default OffersPage