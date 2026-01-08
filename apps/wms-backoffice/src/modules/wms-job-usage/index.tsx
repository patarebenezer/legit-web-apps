import React, { useMemo } from 'react'
import { CoreJobUsagePage } from '@wms-backoffice/job-usage'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreJobUsagePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
