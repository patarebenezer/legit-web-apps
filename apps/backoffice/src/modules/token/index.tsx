import React, { useMemo } from 'react'
import { CoreTokenPage } from '@backoffice/token'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTokenPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
