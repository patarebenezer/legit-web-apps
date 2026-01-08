import React, { useMemo } from 'react'
import { CoreMasterWMSPage } from '@wms-backoffice/master-main'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMasterWMSPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
