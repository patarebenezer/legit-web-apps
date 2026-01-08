import React, { useMemo } from 'react'
import { CoreMiscInPage } from '@wms-backoffice/misc-in'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMiscInPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
