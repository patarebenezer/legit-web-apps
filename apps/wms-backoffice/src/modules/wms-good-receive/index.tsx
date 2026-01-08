import React, { useMemo } from 'react'
import { CoreGoodReceivePage } from '@wms-backoffice/good-receive'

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
