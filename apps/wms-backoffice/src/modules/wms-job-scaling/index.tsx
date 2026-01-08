import React, { useMemo } from 'react'
import { CoreJobScalingPage } from '@wms-backoffice/job-scaling'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreJobScalingPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
