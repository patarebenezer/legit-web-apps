import React, { useMemo } from 'react'
import { CoreMasterDataJournal } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataJournal />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
