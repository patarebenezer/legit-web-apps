import React, { useMemo } from 'react'
import { CoreMiscOutPage } from '@wms-backoffice/misc-out'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMiscOutPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
