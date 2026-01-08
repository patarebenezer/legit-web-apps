import React, { useMemo } from 'react'
import { CoreCostAnalysisPage } from '@prpo/dashboard'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCostAnalysisPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
