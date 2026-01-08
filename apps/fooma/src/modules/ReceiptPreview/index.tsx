import { useEffect, useState } from 'react'
import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { useRouter } from 'next/router'
import { urlSeeHistory } from '@utils/constants'
import { CoreHookMenu } from '@fooma/menu'

import CustomModal from './CustomModal'

type PageProps = {
  baseUrl: string
  cartId: any
  branchCode: string
  transId: string
  companyCode: string
  outletId: number
}

const ReceiptPreview = ({ baseUrl, companyCode, branchCode, transId, outletId }: PageProps) => {
  const router = useRouter()

  const [scrollWidth, setscrollWidth] = useState<number>(0)

  const [isNotPayment, setIsNotPayment] = useState(false)
  const QueryAfterPayment = CoreHookMenu.useGetAfterPaid({ transId })

  // Will Mount
  useEffect(() => {
    const updateScrollDirection = () => {
      setscrollWidth(window.pageYOffset)
    }

    window.addEventListener('scroll', updateScrollDirection) // add event listener

    return () => {
      window.removeEventListener('scroll', updateScrollDirection) // clean up
    }
  }, [scrollWidth])

  return (
    <>
      <CustomModal.NotCompletedPayment open={isNotPayment} onClose={() => setIsNotPayment(false)} />

      <COMPONENT.BaseContainer className='pb-32'>
        <COMPONENT.AlertDownload isScrolled={!!scrollWidth} />

        {/* <COMPONENT.Promo203040 classNames='my-4' /> */}

        {/* Card Receipt */}
        <div className='mt-4'>
          <div>
            <div className='flex flex-col items-center justify-center px-5 py-4 space-y-1'>
              <Image src={SVG.Receipt} alt='' width={204} height={218} />

              <div className='flex items-center justify-center px-12 py-5 text-center'>
                <COMPONENT.TextL variant='white/100' type='medium' className='text-2xl'>
                  Receipt preview no longer available
                </COMPONENT.TextL>
              </div>
              <div className='flex items-center justify-center px-1 py-5 text-center'>
                <COMPONENT.TextL variant='white/100' type='regular' className='text-md'>
                  This link is only valid one hour after generated. Please check your fooma to see your receipt.
                </COMPONENT.TextL>
              </div>
            </div>
          </div>
        </div>

        {/* Card Member */}
        <div className='px-5 mt-4'>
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
      </COMPONENT.BaseContainer>
    </>
  )
}

export default ReceiptPreview
