import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { CoreHookMenu } from '@fooma/menu'
import { urlSeeHistory } from '@utils/constants'

type PageProps = {
  transId: string
}

const OrderClosed = ({ transId }: PageProps) => {
  const QueryAfterPayment = CoreHookMenu.useGetAfterPaid({ transId })
  return (
    <COMPONENT.BaseContainer className='flex flex-col space-y-5 px-5 py-6'>
      <div className='flex flex-col space-y-12 items-center text-center mt-12 grow'>
        <div>
          <div className='flex flex-col space-y-4 items-center'>
            <Image alt='payment-cashier' src={SVG.CheckedWithPulse} />
            <div className='text-center'>
              <COMPONENT.TextLL variant='scl-green/100' type='medium'>
                Bill has been settled and closed.
              </COMPONENT.TextLL>
            </div>
            <div className='space-y-1 text-center'>
              <COMPONENT.TextM variant='white/80' type='regular'>
                Thank you for visiting our restaurant! We hope you enjoy your meal and we look forward to seeing you
                again soon. You can check your FOOMA account to see your receipt.
              </COMPONENT.TextM>
            </div>
          </div>
          {QueryAfterPayment?.data?.data?.phoneNumber && (
            <div className='px-5 mt-8'>
              <COMPONENT.CardContainer>
                <div className='flex items-center justify-center px-5 py-4 space-y-1'>
                  <div className='flex items-center justify-between w-full'>
                    <div className='col-span-1'>
                      <COMPONENT.TextS variant='white/80' type='regular'>
                        Fooma Member
                      </COMPONENT.TextS>
                      <COMPONENT.TextS variant='white/100' type='medium'>
                        {QueryAfterPayment?.data?.data?.phoneNumber
                          ? `+${QueryAfterPayment?.data?.data?.phoneNumber?.replace(/\+/g, '')}`
                          : '-'}
                      </COMPONENT.TextS>
                    </div>
                  </div>
                  <div className='flex items-center flex-none gap-1 px-3 py-1 border border-white-100 rounded-3xl'>
                    <button
                      onClick={() => {
                        window.open(`${urlSeeHistory}`, '_blank')
                      }}
                    >
                      <COMPONENT.TextS variant='white/100' type='medium'>
                        See history
                      </COMPONENT.TextS>
                    </button>
                  </div>
                </div>
              </COMPONENT.CardContainer>
            </div>
          )}
        </div>
      </div>
    </COMPONENT.BaseContainer>
  )
}

export default OrderClosed
