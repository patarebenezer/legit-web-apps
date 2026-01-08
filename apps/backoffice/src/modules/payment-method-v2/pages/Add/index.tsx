import React, { useMemo } from 'react'
import { CoreAddPaymentMethodPage } from '@backoffice/paymentmethodv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddPaymentMethodPage />
  }, [])
  return RenderMain
}

export default MainComponent
