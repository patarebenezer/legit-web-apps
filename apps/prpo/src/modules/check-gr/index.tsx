import React, { useMemo } from 'react'
import { CoreCheckGr } from '@prpo/checkgr'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCheckGr />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
