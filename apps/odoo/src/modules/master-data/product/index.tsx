import React, { useMemo } from 'react'
import { CoreMasterDataProduct } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataProduct />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
