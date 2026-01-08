import React, { useMemo } from 'react'
import { CoreMasterDataPartner } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataPartner />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
