import React, { useMemo } from 'react'
import { CoreTaskForOutletPage } from '@backoffice/task-for-outlet'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreTaskForOutletPage />
  }, [])
  return RenderMain
}

export default MainComponent
