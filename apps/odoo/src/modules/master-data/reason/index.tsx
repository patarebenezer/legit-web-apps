import React, { useMemo } from 'react'
import { CoreMasterReason } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterReason />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
