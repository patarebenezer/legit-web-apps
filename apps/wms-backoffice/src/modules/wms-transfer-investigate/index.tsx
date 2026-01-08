import React, { useMemo } from 'react'
import { CoreTransferInvestigatePage } from '@wms-backoffice/transfer-investigate'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferInvestigatePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
