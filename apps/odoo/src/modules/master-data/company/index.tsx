import React, { useMemo } from 'react'
import { CoreMasterDataCompany } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataCompany />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
