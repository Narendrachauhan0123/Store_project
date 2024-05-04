import { privateApi } from '@api/privateApi';
import Breadcrumbs from '@components/breadcrumb'
import Payment from '@components/cart/payment';
import GlobalSection from '@components/globalSection'
import React from 'react'

async function getPaymentOption() {
  try {
    return privateApi("frontend/payment-gateway?status=5", {
      next: { revalidate: 1800 },
    });
  } catch (error: any) {
    console.log({error})
    return [];
  }
}


const PaymentPage = async() => {
   const [paymentOption] = await getPaymentOption();

  return (
    <div className="">
    <div className="mb-10 mt-8">
      <Breadcrumbs category={{ name: "My Cart", url: "cart" }} subCategory={{name:"Shipping", url:"cart/checkout"}} currentPageTitle="Payment" />
    </div>

    <GlobalSection className='w-6/12'>
      <Payment paymentOption={paymentOption} />
    </GlobalSection>
  </div>
  )
}

export default PaymentPage