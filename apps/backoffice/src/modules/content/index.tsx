import React, { useMemo } from 'react'
import { CoreContentPage } from '@backoffice/content'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreContentPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
