import React, { useMemo } from 'react'
import { CoreAddVoucherBundlePage } from '@backoffice/voucher-bundle'

const MainAdd = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddVoucherBundlePage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainAdd
