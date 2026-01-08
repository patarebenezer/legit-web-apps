import React, { useMemo } from 'react'
import { CoreJobRecapitulationPage } from '@wms-backoffice/job-recapitulation'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreJobRecapitulationPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
