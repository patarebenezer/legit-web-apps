import React, { useMemo } from 'react'
import { CoreRfqLinesPage } from '@prpo/rfq'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRfqLinesPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
