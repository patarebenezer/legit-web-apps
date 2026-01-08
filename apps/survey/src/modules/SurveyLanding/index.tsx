'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import * as CoreHookMenu from '@/hooks'
import * as ServiceType from '@/services/types'
import * as COMPONENT from '@/components'

export default function FeedbackLanding() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  const generalSurveyId = searchParams?.get('generalSurveyId') || ''
  const memberCode = searchParams?.get('memberCode') || ''
  const salesNum = searchParams?.get('salesNum') || ''

  const [baseUrl, setBaseUrl] = useState<string>('')
  const [params, setParams] = useState<string>('')
  const [activeLoading, setActiveLoading] = useState<boolean>(true)

  const SnapshotGetGeneralQuestion = CoreHookMenu.useGetGeneralQuestion()

  useEffect(() => {
    if (pathname) {
      setBaseUrl(pathname?.substring(1)?.split('/')?.[0])
    }
  }, [pathname])

  useEffect(() => {
    if (searchParams) {
      const _params: string[] = []
      searchParams?.forEach((value, key) => _params.push(`${key}=${value}`))
      setParams(_params.join('&'))
    }
  }, [searchParams])

  useEffect(() => {
    SnapshotGetGeneralQuestion.mutate(
      { generalSurveyId, memberCode, salesNum },
      {
        onSuccess(response: ServiceType.IResponseGetGeneralQuestion) {
          setActiveLoading(false)

          if (!response?.data?.isAvailable) {
            router.push(`/${baseUrl}/blocker?${params}`)
          } else if (response?.data?.isCompleted) {
            router.push(`/${baseUrl}/success?${params}`)
          }
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseUrl, generalSurveyId, memberCode, params, router, salesNum])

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
        <main className='w-full h-full flex flex-col justify-between px-5'>
          <div className='flex flex-col gap-20 py-16'>
            <div className='text-center'>
              <p className='text-xl text-white/80 font-medium'>
                Please take 3 minutes to <br /> complete this survey
              </p>
            </div>

            <div className='text-center text-base text-white/50 font-normal'>
              <div>
                <p>Sales Number: {searchParams?.get('salesNum') || '-'}</p>
              </div>

              <div>
                <p>Member ID: {searchParams?.get('memberCode') || '-'}</p>
              </div>
            </div>
          </div>
        </main>

        <div className='fixed left-0 bottom-0 w-full'>
          <div className='w-full max-w-md mx-auto px-5 py-4 bg-scaffold-100'>
            <COMPONENT.Button
              label='Next'
              variant='primary'
              size='xl'
              handleOnClick={() => router.push(`/${baseUrl}/question?${params}`)}
            />
          </div>
        </div>
      </>
    )
  }, [baseUrl, params, router, searchParams])

  return (
    <RenderLayout>
      {(activeLoading || SnapshotGetGeneralQuestion?.isLoading) && <COMPONENT.Loading />}

      {RenderMain}
    </RenderLayout>
  )
}
