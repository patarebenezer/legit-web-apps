import React, { useMemo } from 'react'
import { CoreMissionPage } from '@backoffice/mission'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMissionPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
