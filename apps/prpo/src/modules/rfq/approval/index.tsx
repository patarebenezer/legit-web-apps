import React, { useMemo } from 'react'
import { CoreRfqApprovalPage } from '@prpo/rfq'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRfqApprovalPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
