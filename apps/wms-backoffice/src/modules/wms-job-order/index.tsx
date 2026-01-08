import React, { useMemo } from 'react'
import { CoreJobOrderPage } from '@wms-backoffice/joborder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreJobOrderPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
