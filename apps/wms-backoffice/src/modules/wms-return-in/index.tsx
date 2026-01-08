import React, { useMemo } from 'react'
import { CoreReturnInPage } from '@wms-backoffice/return-in'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreReturnInPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
