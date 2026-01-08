'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import * as CoreHookMenu from '@/hooks'
import * as ServiceType from '@/services/types'
import * as COMPONENT from '@/components'
import * as MODULE from '@/modules'

export default function Home() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [companyCode, outletCode, transId, menu] = pathname?.substring(1)?.split('/') || []
  const baseUrl = `/${companyCode}/${outletCode}/${transId}`

  const [activeLoading, setActiveLoading] = useState<boolean>(true)
  const [params, setParams] = useState<string>('')
  const [dataGetGuestQuestion, setDataGetGuestQuestion] = useState<ServiceType.IDataGetGuestQuestion>({
    salesNum: '',
    surveyId: '',
    surveyQuestionDataList: []
  })

  const SnapshotGetGuestQuestion = CoreHookMenu.useGetGuestQuestion()

  // Snapshot
  useEffect(() => {
    SnapshotGetGuestQuestion.mutate(
      { companyCode, outletCode, transId },
      {
        onSuccess(response: ServiceType.IResponseGetGuestQuestion) {
          setActiveLoading(false)
          setDataGetGuestQuestion(response?.data?.data)
        },
        onError(error: any) {
          setActiveLoading(false)
          if (error?.response?.data?.message === 'SALES_NUM_ALREADY_EXIST') {
            router.push(`${baseUrl}/feedback-success?${params}`)
          }
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outletCode, params])

  useEffect(() => {
    if (searchParams && !params) {
      const _params: string[] = []

      searchParams?.forEach((value, key) => _params.push(`${key}=${value}`))

      setParams(_params.join('&'))
    }
  }, [params, searchParams])

  const RenderMain = useMemo(() => {
    if (!companyCode || !outletCode || !transId) return null

    switch (menu) {
      case 'order':
        return <MODULE.FeedbackLanding baseUrl={baseUrl} data={dataGetGuestQuestion} params={params} />

      case 'feedback-question':
        return (
          <MODULE.FeedbackQuestion baseUrl={baseUrl} data={dataGetGuestQuestion} params={params} transId={transId} />
        )

      case 'feedback-success':
        return <MODULE.FeedbackSuccess baseUrl={baseUrl} params={params} transId={transId} outletCode={outletCode} />

      default:
        return null
    }
  }, [baseUrl, companyCode, dataGetGuestQuestion, menu, outletCode, params, transId])

  return (
    <>
      {(activeLoading || SnapshotGetGuestQuestion?.isLoading) && <COMPONENT.Loading />}

      {RenderMain}
    </>
  )
}
