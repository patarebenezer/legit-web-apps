import React, { useMemo } from 'react'
import { CorePurchaseRequestPage } from '@wms-backoffice/purchaserequest'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePurchaseRequestPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
