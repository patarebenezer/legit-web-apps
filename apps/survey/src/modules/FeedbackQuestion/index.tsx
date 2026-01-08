'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import * as CoreHookMenu from '@/hooks'
import * as ServiceType from '@/services/types'
import * as TypeFeedback from '@/types/feedback'
import * as COMPONENT from '@/components'
import * as IMG from '@/configs/images'
import { linkToFoomaPwa } from '@/utils/constants'

interface IProps {
  baseUrl: string
  data: ServiceType.IDataGetGuestQuestion
  params: string
  transId: string
}

export default function FeedbackQuestion({ baseUrl, data, params, transId }: IProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [surveyQuestionDataList, setSurveyQuestionDataList] = useState<TypeFeedback.SurveyQuestionDataList[]>([])
  const [surveyAnswerDataList, setSurveyAnswerDataList] = useState<TypeFeedback.SurveyAnswerDataList[]>([])
  const [activeQuestion, setActiveQuestion] = useState<number>(0)
  const [activeAlertRequired, setActiveAlertRequired] = useState<boolean>(false)

  const MutationGuestCustomerResponse = CoreHookMenu.usePostGuestCustomerResponse({
    memberCode: searchParams?.get('memberCode') ? searchParams?.get('memberCode') : null
  })

  // Handler
  const OnChangeInputHandle = useCallback(
    (_value: string | string[]) => {
      setActiveAlertRequired(false)
      setSurveyAnswerDataList((_prev: TypeFeedback.SurveyAnswerDataList[]) => {
        return _prev?.map((_answer: TypeFeedback.SurveyAnswerDataList, _index: number) => {
          if (_index === activeQuestion) {
            return {
              ..._answer,
              responseText: _value,
              completionStatusQuestion: !!_value?.length
            }
          }

          return _answer
        })
      })
    },
    [activeQuestion]
  )

  const handleOnSubmit = useCallback(() => {
    MutationGuestCustomerResponse.mutate(
      {
        guestCustomerName: '',
        salesNumber: data?.salesNum,
        reward: '',
        surveyId: data?.surveyId,
        surveyQuestionDataList: surveyAnswerDataList?.map(
          (_data: TypeFeedback.SurveyAnswerDataList, _index: number) => {
            return typeof _data?.responseText !== 'string'
              ? { ..._data, responseText: JSON.stringify(_data?.responseText) }
              : {
                  ..._data,
                  responseText:
                    surveyQuestionDataList?.[_index]?.surveyQuestionTypeCode === TypeFeedback.QuestionTypes.LAQ ||
                    surveyQuestionDataList?.[_index]?.surveyQuestionTypeCode === TypeFeedback.QuestionTypes.SAQ
                      ? _data?.responseText?.replace(/"/g, '\\"')
                      : _data.responseText
                }
          }
        ),
        transId: transId,
        triggerStatus: 'qr code'
      },
      {
        onSuccess() {
          router.push(`${baseUrl}/feedback-success?${params}`)
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseUrl, params, router, surveyAnswerDataList])

  // Mount
  useEffect(() => {
    if (data?.surveyQuestionDataList?.length) {
      setSurveyQuestionDataList(data?.surveyQuestionDataList)
      setSurveyAnswerDataList(
        data?.surveyQuestionDataList?.map((_question: TypeFeedback.SurveyQuestionDataList) => ({
          surveyQuestionId: _question?.surveyQuestionId,
          responseText: _question?.surveyQuestionTypeCode === TypeFeedback.QuestionTypes.MCQ ? [] : '',
          completionStatusQuestion: false
        }))
      )
    }
  }, [data?.surveyQuestionDataList])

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
      <main className='relative w-full h-full'>
        <COMPONENT.HeaderFeedback current={activeQuestion + 1} total={surveyQuestionDataList?.length} />

        {surveyQuestionDataList?.length > 0 && (
          <COMPONENT.InputFeedback
            {...surveyQuestionDataList[activeQuestion]}
            {...surveyAnswerDataList[activeQuestion]}
            onChange={(_value: string | string[]) => OnChangeInputHandle(_value)}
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
                  router.push(`${baseUrl}/order?${params}`)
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
                  !surveyAnswerDataList?.[activeQuestion]?.responseText?.length
                ) {
                  setActiveAlertRequired(true)
                } else if (activeQuestion === surveyQuestionDataList?.length - 1) {
                  handleOnSubmit()
                } else {
                  setActiveAlertRequired(false)
                  setActiveQuestion(prev => prev + 1)
                }
              }}
            />
          </div>
        </div>
      </main>
    )
  }, [
    OnChangeInputHandle,
    activeAlertRequired,
    activeQuestion,
    baseUrl,
    handleOnSubmit,
    params,
    router,
    surveyAnswerDataList,
    surveyQuestionDataList
  ])

  return (
    <RenderLayout>
      {MutationGuestCustomerResponse?.isLoading && <COMPONENT.Loading />}

      {RenderMain}
    </RenderLayout>
  )
}
