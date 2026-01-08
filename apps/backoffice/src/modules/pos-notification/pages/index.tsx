import React, { useMemo } from 'react'
import { CorePosNotificationPage } from '@backoffice/posnotification'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePosNotificationPage />
  }, [])
  return RenderMain
}

export default MainComponent
