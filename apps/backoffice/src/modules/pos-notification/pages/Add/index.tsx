import React, { useMemo } from 'react'
import { CoreAddPosNotificationPage } from '@backoffice/posnotification'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddPosNotificationPage />
  }, [])
  return RenderMain
}

export default MainComponent
