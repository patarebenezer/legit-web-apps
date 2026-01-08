import React, { useMemo } from 'react'
import { CoreProductCodePage } from '@wms-backoffice/productcode'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreProductCodePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
