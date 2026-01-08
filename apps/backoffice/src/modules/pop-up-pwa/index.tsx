import React, { useMemo } from 'react'
import { CorePopUpPWAPage } from '@backoffice/pop-up-pwa'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePopUpPWAPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
