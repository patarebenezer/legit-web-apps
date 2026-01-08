import React, { useMemo } from 'react'
import { CoreAutoApprovalPoPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAutoApprovalPoPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
