import React, { useMemo } from 'react'
import { CoreJobResultPage } from '@wms-backoffice/job-result'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreJobResultPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
