import React, { useMemo } from 'react'
import { CoreDemandPlannerGenerateForecastPage } from '@wms-backoffice/demand-planner'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDemandPlannerGenerateForecastPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
