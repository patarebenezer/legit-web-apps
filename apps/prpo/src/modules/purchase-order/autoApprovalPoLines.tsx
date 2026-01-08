import React, { useMemo } from 'react'
import { CoreAutoApprovalPoLinesPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAutoApprovalPoLinesPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
