import React, { useMemo } from 'react'
import { CoreVoucherPage } from '@backoffice/voucher'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreVoucherPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
