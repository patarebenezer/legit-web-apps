import React, { useMemo } from 'react'
import { CoreStaffPintarPage } from '@backoffice/staff-pintar'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreStaffPintarPage />
  }, [])
  return RenderMain
}

export default MainComponent
