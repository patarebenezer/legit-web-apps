import React, { FC, useMemo } from 'react'
import { CoreDemandPlannerGeneratedForecastHistoryDetailPage } from '@wms-backoffice/demand-planner'

interface IProps {
  generatedId: string
}

const MainDetail: FC<IProps> = props => {
  const { generatedId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDemandPlannerGeneratedForecastHistoryDetailPage generatedId={generatedId} />
      </>
    )
  }, [generatedId])

  return RenderMain
}

export default MainDetail
