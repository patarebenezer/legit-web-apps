import React, { useMemo } from 'react'
import { CoreMasterPaymentTerms } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterPaymentTerms />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
