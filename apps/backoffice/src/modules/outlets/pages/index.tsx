import React, { useMemo } from 'react'
import { CoreOutletPage } from '@backoffice/outlet'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreOutletPage />
  }, [])
  return RenderMain
}

export default MainComponent
