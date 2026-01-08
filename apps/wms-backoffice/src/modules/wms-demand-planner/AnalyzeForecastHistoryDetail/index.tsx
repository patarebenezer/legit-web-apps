import React, { FC, useMemo } from 'react'
import { CoreDemandPlannerAnalyzeForecastHistoryDetailPage } from '@wms-backoffice/demand-planner'

interface IProps {
  analyzedId: string
}

const MainDetail: FC<IProps> = props => {
  const { analyzedId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDemandPlannerAnalyzeForecastHistoryDetailPage analyzedId={analyzedId} />
      </>
    )
  }, [analyzedId])

  return RenderMain
}

export default MainDetail
