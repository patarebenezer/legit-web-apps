import React, { useMemo } from 'react'
import { CoreAddCustomerGroupPage } from '@backoffice/customergroup'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddCustomerGroupPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
