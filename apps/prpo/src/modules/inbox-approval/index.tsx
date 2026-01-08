import React, { useMemo } from 'react'
import { CoreApprovalPage } from '@prpo/inboxapproval'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreApprovalPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
