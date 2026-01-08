import React, { useMemo } from 'react'
import { CoreMasterTax } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterTax />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
