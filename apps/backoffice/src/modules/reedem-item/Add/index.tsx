import React, { useMemo } from 'react'
import { CoreAddReedemItemPage } from '@backoffice/reedemitem'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddReedemItemPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
