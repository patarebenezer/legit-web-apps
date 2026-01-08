'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import * as ServiceType from '@/services/types'
import * as COMPONENT from '@/components'
import * as IMG from '@/configs/images'
import { linkToFoomaPwa } from '@/utils/constants'

interface IProps {
  baseUrl: string
  data: ServiceType.IDataGetGuestQuestion
  params: string
}

export default function FeedbackLanding({ baseUrl, data, params }: IProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const RenderLayout = useCallback(
    ({ children }: { children: React.ReactNode }) => {
      return (
        <main className='w-full h-full bg-scaffold-100'>
          <div className='w-full max-w-md h-full flex flex-col mx-auto overflow-auto'>
            {!searchParams?.get('fooma') && (
              <div className='flex justify-between px-5 py-4'>
                <Image className='invisible' src={IMG.Close} alt='' width={24} height={24} />

                <p className='text-xl text-white font-bold'>Feedback</p>
                {!searchParams?.get('cartId') ? (
                  <Image className='invisible' src={IMG.Close} alt='' width={24} height={24} />
                ) : (
                  <a href={`${linkToFoomaPwa}${baseUrl}/view-order?cartId=${searchParams?.get('cartId')}`}>
                    <Image src={IMG.Close} alt='' width={24} height={24} />
                  </a>
                )}
              </div>
            )}

            {children}
          </div>
        </main>
      )
    },
    [baseUrl, searchParams]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <main className='w-full h-full flex flex-col justify-between px-5'>
          <div className='flex flex-col gap-20 py-16'>
            <div className='text-center'>
              <p className='text-xl text-white/80 font-medium'>
                Please take 3 minutes to <br /> complete this survey
              </p>
            </div>

            <div className='text-center text-base text-white/50 font-normal'>
              <div>
                <p>Sales Number: {data?.salesNum || '-'}</p>
              </div>

              {/* <div>
                <p>Member ID: -</p>
              </div> */}
            </div>
          </div>
        </main>

        <div className='fixed left-0 bottom-0 w-full'>
          <div className='w-full max-w-md mx-auto px-5 py-4 bg-scaffold-100'>
            <COMPONENT.Button
              label='Next'
              variant='primary'
              size='xl'
              handleOnClick={() => router.push(`${baseUrl}/feedback-question?${params}`)}
            />
          </div>
        </div>
      </>
    )
  }, [baseUrl, data?.salesNum, params, router])

  return <RenderLayout>{RenderMain}</RenderLayout>
}
