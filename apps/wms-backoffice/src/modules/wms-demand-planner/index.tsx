import React, { useMemo } from 'react'
import { CoreDemandPlannerPage } from '@wms-backoffice/demand-planner'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDemandPlannerPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
