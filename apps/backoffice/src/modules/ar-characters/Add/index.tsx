import React, { useMemo } from 'react'
import { CoreAddARCharactersPage } from '@backoffice/ar-characters'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddARCharactersPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
