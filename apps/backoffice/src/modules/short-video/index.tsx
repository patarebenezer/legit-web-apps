import React, { useMemo } from 'react'
import { CoreShortVideoPage } from '@backoffice/short-video'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreShortVideoPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
