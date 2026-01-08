import React, { useMemo } from 'react'
import { CoreDemandPlannerAnalyzeForecastPage } from '@wms-backoffice/demand-planner'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDemandPlannerAnalyzeForecastPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
