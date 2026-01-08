import React, { useMemo } from 'react'
import { CorePettyCashPage } from '@wms-backoffice/petty-cash'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePettyCashPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
