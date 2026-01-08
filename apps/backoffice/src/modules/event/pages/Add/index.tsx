import React, { useMemo } from 'react'
import { CoreAddEventPage } from '@backoffice/event'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddEventPage />
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
