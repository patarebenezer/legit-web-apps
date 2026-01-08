'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import * as Constant from '@/utils/constants'
import * as COMPONENT from '@/components'
import * as IMG from '@/configs/images'

interface IProps {
  baseUrl: string
  params: string
  transId: string
  outletCode: string
}

export default function FeedbackLanding({ baseUrl, params, transId, outletCode }: IProps) {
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
                  <a href={`${Constant.linkToFoomaPwa}${baseUrl}/view-order?cartId=${searchParams?.get('cartId')}`}>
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
        <main className='w-full h-full flex flex-col px-5'>
          <div>
            <div className='relative'>
              <Image className='object-contain' src={IMG.FeedbackSuccessIllustration} alt='' />
            </div>

            <div className='mt-4 text-center'>
              <p className='text-2xl text-white font-bold'>Thank you for your feedback</p>
            </div>

            <div className='mt-3 text-center'>
              <p className='text-base text-white font-normal'>
                Your feedback will be our fuel to improve and serve you better in the future.
              </p>
            </div>
          </div>

          {/* <div className='relative py-8'>
            <Image className='object-contain' src={IMG.FeedbackSuccessReward} alt='' />
          </div> */}
        </main>

        <div className='z-50 fixed left-0 bottom-0 w-full'>
          <div className='w-full max-w-md mx-auto px-5 py-4 bg-scaffold-100'>
            {searchParams?.get('cartIdFooma') ? (
              <a
                href={`${
                  Constant?.deeplinkCartBill
                }TabHome/CartBill?transId=${transId}&outletCode=${outletCode}&cartId=${searchParams?.get(
                  'cartIdFooma'
                )}`}
              >
                <COMPONENT.Button
                  label={searchParams?.get('cartIdFooma') ? 'Close Survey' : 'Download Fooma'}
                  type='outline'
                  size='xl'
                  handleOnClick={() => {}}
                />
              </a>
            ) : (
              <a target='_blank' rel='noopener noreferrer' href={Constant?.deeplink}>
                <COMPONENT.Button
                  label={searchParams?.get('cartIdFooma') ? 'Close Survey' : 'Download Fooma'}
                  type='outline'
                  size='xl'
                  handleOnClick={() => {}}
                />
              </a>
            )}
          </div>
        </div>
      </>
    )
  }, [outletCode, searchParams, transId])

  return <RenderLayout>{RenderMain}</RenderLayout>
}
