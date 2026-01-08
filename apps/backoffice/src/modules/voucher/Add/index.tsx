import React, { useMemo } from 'react'
import { CoreAddVoucherPage } from '@backoffice/voucher'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddVoucherPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
