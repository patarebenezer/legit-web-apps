import React, { useMemo } from 'react'
import { CoreAddJobOrderPage } from '@wms-backoffice/joborder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddJobOrderPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
