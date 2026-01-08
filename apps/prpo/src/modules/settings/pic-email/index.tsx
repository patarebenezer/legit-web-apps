import React, { useMemo } from 'react'
import { CorePicEmail } from '@prpo/settings'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePicEmail />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
