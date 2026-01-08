import React, { useMemo } from 'react'
import { CoreArActivityPage } from '@backoffice/ar-activity'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreArActivityPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
