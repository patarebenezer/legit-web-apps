import React, { useMemo } from 'react'
import { CoreTransactionPage } from '@backoffice/transaction'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreTransactionPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
