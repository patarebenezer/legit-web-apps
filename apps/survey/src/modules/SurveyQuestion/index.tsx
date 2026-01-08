'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import * as CoreHookMenu from '@/hooks'
import * as CoreUtilsCookies from '@/utils/cookie'
import * as ServiceType from '@/services/types'
import * as TypeSurvey from '@/types/survey'
import * as COMPONENT from '@/components'
import * as IMG from '@/configs/images'

export default function FeedbackQuestion() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  const generalSurveyId = searchParams?.get('generalSurveyId') || ''
  const memberCode = searchParams?.get('memberCode') || ''
  const salesNum = searchParams?.get('salesNum') || ''

  const [baseUrl, setBaseUrl] = useState<string>('')
  const [params, setParams] = useState<string>('')
  const [activeQuestion, setActiveQuestion] = useState<number>(0)
  const [activeAlertRequired, setActiveAlertRequired] = useState<boolean>(false)
  const [surveyQuestionDataList, setSurveyQuestionDataList] = useState<TypeSurvey.SurveyQuestionDataList[]>([])
  const [surveyAnswerDataList, setSurveyAnswerDataList] = useState<TypeSurvey.SurveyAnswerDataList[]>([])

  const SnapshotGetGeneralQuestion = CoreHookMenu.useGetGeneralQuestion()
  const MutationGeneralAnswer = CoreHookMenu.usePostGeneralAnswer()
  const MutationGeneralAllAnswer = CoreHookMenu.usePostGeneralAllAnswer()

  const onChangeInputHandle = useCallback(
    (_value: string | string[]) => {
      setActiveAlertRequired(false)
      setSurveyAnswerDataList((_prev: TypeSurvey.SurveyAnswerDataList[]) => {
        return _prev?.map((_answer: TypeSurvey.SurveyAnswerDataList, _index: number) => {
          if (_index === activeQuestion) {
            return {
              ..._answer,
              answer: _value
            }
          }

          return _answer
        })
      })
    },
    [activeQuestion]
  )

  const handleOnNext = useCallback(() => {
    const _answer = surveyAnswerDataList?.[activeQuestion]?.answer
    const _questionId = surveyAnswerDataList?.[activeQuestion]?.questionId

    MutationGeneralAnswer.mutate(
      {
        answer: _answer?.length ? (typeof _answer !== 'string' ? JSON.stringify(_answer) : _answer) : '',
        generalSurveyId,
        memberCode,
        questionId: _questionId,
        salesNum
      },
      {
        onSuccess() {
          setActiveQuestion(prev => prev + 1)
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestion, generalSurveyId, memberCode, salesNum, surveyAnswerDataList])

  const handleOnSubmit = useCallback(() => {
    MutationGeneralAllAnswer.mutate(
      {
        allAnswers: surveyAnswerDataList?.map((_data: TypeSurvey.SurveyAnswerDataList) => {
          return typeof _data?.answer !== 'string'
            ? { ..._data, answer: _data?.answer?.length ? JSON.stringify(_data.answer) : '' }
            : _data
        }),
        generalSurveyId,
        memberCode,
        salesNum
      },
      {
        onSuccess(response: ServiceType.IResponseSubmitGeneralQuestion) {
          CoreUtilsCookies.setCookie('rewardName', response?.data?.rewardName || '')
          router.push(`/${baseUrl}/success?${params}`)
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestion, baseUrl, generalSurveyId, memberCode, params, router, salesNum, surveyAnswerDataList])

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
          if (!response?.data?.isAvailable) {
            router.push(`/${baseUrl}/blocker?${params}`)
          } else if (response?.data?.isCompleted) {
            router.push(`/${baseUrl}/success?${params}`)
          } else {
            setSurveyQuestionDataList(response?.data?.data?.questions || [])
          }
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseUrl, generalSurveyId, memberCode, params, router, salesNum])

  useEffect(() => {
    if (surveyQuestionDataList?.length) {
      setSurveyAnswerDataList(
        surveyQuestionDataList?.map(_question => ({
          answer: _question?.type === TypeSurvey?.QuestionTypes?.CB ? [] : '',
          questionId: _question?.questionId
        }))
      )
    }
  }, [surveyQuestionDataList, surveyQuestionDataList?.length])

  const RenderLayout = useCallback(({ children }: { children: React.ReactNode }) => {
    return (
      <main className='w-full h-full bg-scaffold-100'>
        <div className='w-full max-w-md h-full flex flex-col mx-auto overflow-auto'>{children}</div>
      </main>
    )
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <main className='relative w-full h-full'>
        <COMPONENT.HeaderFeedback current={activeQuestion + 1} total={surveyQuestionDataList?.length} />

        {surveyQuestionDataList?.length > 0 && (
          <COMPONENT.InputSurvey
            {...surveyQuestionDataList[activeQuestion]}
            {...surveyAnswerDataList[activeQuestion]}
            onChange={(_value: string | string[]) => onChangeInputHandle(_value)}
          />
        )}

        {activeAlertRequired && <COMPONENT.AlertFeedback />}

        <div className='fixed bottom-0 left-0 w-full h-auto'>
          <div className='w-full h-auto max-w-md px-5 py-8 flex gap-2.5 mx-auto bg-scaffold-100'>
            <COMPONENT.Button
              label='Back'
              iconLeft={IMG.ChevronLeft}
              type='outline'
              size='xl'
              handleOnClick={() => {
                if (activeQuestion) {
                  setActiveAlertRequired(false)
                  setActiveQuestion(prev => prev - 1)
                } else {
                  router.push(`/${baseUrl}?${params}`)
                }
              }}
            />

            <COMPONENT.Button
              label={activeQuestion === surveyQuestionDataList?.length - 1 ? 'Submit' : 'Next'}
              iconRight={IMG.ChevronRight}
              variant='primary'
              size='xl'
              handleOnClick={() => {
                if (
                  surveyQuestionDataList?.[activeQuestion]?.isRequired &&
                  !surveyAnswerDataList?.[activeQuestion]?.answer?.length
                ) {
                  setActiveAlertRequired(true)
                } else if (activeQuestion === surveyQuestionDataList?.length - 1) {
                  setActiveAlertRequired(false)
                  handleOnSubmit()
                } else {
                  setActiveAlertRequired(false)
                  handleOnNext()
                }
              }}
            />
          </div>
        </div>
      </main>
    )
  }, [
    activeAlertRequired,
    activeQuestion,
    baseUrl,
    handleOnNext,
    handleOnSubmit,
    onChangeInputHandle,
    params,
    router,
    surveyAnswerDataList,
    surveyQuestionDataList
  ])

  return (
    <RenderLayout>
      {SnapshotGetGeneralQuestion?.isLoading && <COMPONENT.Loading />}

      {RenderMain}
    </RenderLayout>
  )
}
