import React, { useMemo } from 'react'
import { CoreNotificationPage } from '@backoffice/notification'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreNotificationPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
