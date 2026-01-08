import React, { useMemo } from 'react'
import { CoreMasterWarehouse } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterWarehouse />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
