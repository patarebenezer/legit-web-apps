import React, { useMemo } from 'react'
import { CoreMasterDataAccount } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataAccount />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
