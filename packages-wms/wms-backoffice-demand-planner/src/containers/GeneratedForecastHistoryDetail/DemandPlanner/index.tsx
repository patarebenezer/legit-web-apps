/* React Imports */
import React, { useState, useEffect } from 'react'

/* Third Party Imports */
import dayjs from 'dayjs'
import FormSection from './FormSection'
import LoadingSection from './LoadingSection'
import ForecastResultSection from './ForecastResultSection'
import { getPeriod } from 'src/utils'
import { useGetDetailGeneratedFc } from 'src/hooks'

/* Type Imports */
import type { IFormattedResponse } from '../types'

interface IProps {
  generatedId: string
}

const DemandPlannerGeneratedForecastHistoryDetailPage: React.FC<IProps> = props => {
  const { generatedId } = props

  /* States */
  const [formattedResponse, setFormattedResponse] = useState<IFormattedResponse | null>(null)
  const [isInActivePeriod, setIsInActivePeriod] = useState(false)

  /* Queries */
  const { data, isSuccess, refetch } = useGetDetailGeneratedFc({ id: generatedId })

  /* Effects */
  useEffect(() => {
    if (isSuccess) {
      const currentPeriod = getPeriod()
      const nextPeriod = getPeriod(dayjs(currentPeriod.lastDateOfPeriod).add(1, 'day').format('YYYY-MM-DD'))
      const parsedPromotionJson = JSON.parse(data.data.promotionJson)
      const promotion_json = parsedPromotionJson.promotion_json
      promotion_json.data = promotion_json.data.map((promo: any) => ({
        ...promo,
        promo_target_menuname: promo.promo_target_menuname.split(','),
        promo_target_outlet_name: promo.promo_target_outlet_name.split(',')
      }))
      setFormattedResponse({
        data: {
          ...data.data,
          promotionJson: parsedPromotionJson
        }
      })
      setIsInActivePeriod(
        dayjs(data.data.forecastDate).isBetween(
          currentPeriod.firstDateOfPeriod,
          nextPeriod.lastDateOfPeriod,
          'day',
          '[]'
        )
      )
    }
  }, [isSuccess, data])

  /* Variables */
  const status = data?.data.status ?? ''

  if (
    ['AUTHORIZED', 'READY_TO_ANALYZED', 'ANALYZED'].includes(status) &&
    (formattedResponse?.data.percentage ?? 0) >= 100
  ) {
    return (
      <ForecastResultSection
        data={formattedResponse}
        refetch={refetch}
        generatedId={generatedId}
        isInActivePeriod={isInActivePeriod}
      />
    )
  } else if (status === 'AUTHORIZED' && formattedResponse?.data.percentage !== 100) {
    return <LoadingSection generatedId={generatedId} data={formattedResponse} refetch={refetch} />
  } else {
    return <FormSection id={generatedId} data={formattedResponse} onSuccessSubmit={() => refetch()} />
  }
}

export default DemandPlannerGeneratedForecastHistoryDetailPage
