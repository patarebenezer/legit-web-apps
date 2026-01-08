import React, { useMemo } from 'react'
import { CoreVoucherBundlePage } from '@backoffice/voucher-bundle'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreVoucherBundlePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
