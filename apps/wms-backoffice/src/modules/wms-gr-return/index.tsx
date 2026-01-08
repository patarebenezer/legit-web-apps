import React, { useMemo } from 'react'
import { CoreGoodReceiveReturnPage } from '@wms-backoffice/gr-return'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGoodReceiveReturnPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
