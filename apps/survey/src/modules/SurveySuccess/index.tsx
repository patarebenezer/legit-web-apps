'use client'

import Image from 'next/image'
import { useCallback, useMemo } from 'react'
import * as CoreUtilsCookies from '@/utils/cookie'
import * as Constant from '@/utils/constants'
import * as COMPONENT from '@/components'
import * as IMG from '@/configs/images'

export default function FeedbackLanding() {
  const rewardName = CoreUtilsCookies.getCookie('rewardName')

  const RenderLayout = useCallback(({ children }: { children: React.ReactNode }) => {
    return (
      <main className='w-full h-full bg-scaffold-100'>
        <div className='w-full max-w-md h-full flex flex-col mx-auto overflow-auto'>{children}</div>
      </main>
    )
  }, [])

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

          {rewardName && (
            <div onClick={() => CoreUtilsCookies.setCookie('rewardName', '')} className='relative mt-10'>
              <a target='_blank' rel='noopener noreferrer' href={Constant?.deeplinkToVoucherList}>
                <Image className='object-contain' src={IMG.GeneralSurveyVoucher} alt='' />

                <div className='absolute inset-0 flex justify-end items-center'>
                  <div className='max-w-[80%] px-3 text-left text-[#1A1A1A]/80'>
                    <div className='text-base font-black'>{rewardName}</div>
                    <div className='text-xs font-medium'>Congrats you have {rewardName?.toLocaleLowerCase()}</div>
                  </div>
                </div>
              </a>
            </div>
          )}
        </main>

        <div className='z-50 fixed left-0 bottom-0 w-full'>
          <div className='w-full max-w-md mx-auto px-5 py-4 bg-scaffold-100'>
            <a target='_blank' rel='noopener noreferrer' href={Constant?.deeplinkGeneralSurvey}>
              <COMPONENT.Button label='Go to homepage' type='outline' size='xl' handleOnClick={() => {}} />
            </a>
          </div>
        </div>
      </>
    )
  }, [rewardName])

  return <RenderLayout>{RenderMain}</RenderLayout>
}
