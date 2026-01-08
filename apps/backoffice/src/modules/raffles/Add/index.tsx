import React, { useMemo } from 'react'
import { CoreAddRafflesPage } from '@backoffice/raffles'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddRafflesPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
