import React, { useMemo } from 'react'
import { CoreMasterUom } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterUom />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
