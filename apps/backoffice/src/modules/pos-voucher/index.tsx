import React, { useMemo } from 'react'
import { CorePOSVoucherPage } from '@backoffice/pos-voucher'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePOSVoucherPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
