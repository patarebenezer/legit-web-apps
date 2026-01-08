import React, { useMemo } from 'react'
import { CoreReasonPage } from '@wms-backoffice/reason'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreReasonPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
