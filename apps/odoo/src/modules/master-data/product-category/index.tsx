import React, { useMemo } from 'react'
import { CoreMasterDataProductCategory } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataProductCategory />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
