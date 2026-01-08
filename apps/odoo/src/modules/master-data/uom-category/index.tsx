import React, { useMemo } from 'react'
import { CoreMasterUomCategory } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterUomCategory />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
