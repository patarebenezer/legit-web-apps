import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import Image from 'next/image'

export default function ThankYou() {
  return (
    <COMPONENT.BaseContainer className='text-center space-y-2 flex flex-col items-center justify-center px-5'>
      <Image alt='payment-cashier' src={SVG.Feedback} width={290} height={290} className='mt-[-20px]' />
      <COMPONENT.TextLLL variant='white/100' type='bold'>
        Thank for your feedback
      </COMPONENT.TextLLL>
      <COMPONENT.TextL type='regular' variant='white/80'>
        Your feedback will be our fuel to improve and serve you better in the future.
      </COMPONENT.TextL>
    </COMPONENT.BaseContainer>
  )
}
