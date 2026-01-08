import React, { useMemo } from 'react'
import { CorePaymentMethodPage } from '@backoffice/paymentmethodv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePaymentMethodPage />
  }, [])
  return RenderMain
}

export default MainComponent
