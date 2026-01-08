'use client'

import { useCallback, useMemo } from 'react'
import * as Constant from '@/utils/constants'
import * as COMPONENT from '@/components'

export default function FeedbackLanding() {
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
        <main className='w-full h-full flex flex-col justify-center px-5'>
          <div className='h-1/2'>
            <div className='mt-4 text-center'>
              <p className='text-xl text-white font-medium'>
                Hi, seems like this survey was not intended to target you, but thanks for being so enthusiastic to
                engage with us! We will be thrilled to get your feedback next time.
              </p>
            </div>
          </div>

          {/* <div className='relative py-8'>
            <Image className='object-contain' src={IMG.FeedbackSuccessReward} alt='' />
          </div> */}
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
  }, [])

  return <RenderLayout>{RenderMain}</RenderLayout>
}
