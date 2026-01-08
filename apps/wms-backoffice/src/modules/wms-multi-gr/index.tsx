import React, { useMemo } from 'react'
import { CoreGoodReceivePage } from '@wms-backoffice/gr-multi'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGoodReceivePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
