import React, { useMemo } from 'react'
import { CoreAddPOSVoucherPage } from '@backoffice/pos-voucher'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddPOSVoucherPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
