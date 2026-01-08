import React, { useMemo } from 'react'
import { CoreAddNotificationPage } from '@backoffice/notification'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddNotificationPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
