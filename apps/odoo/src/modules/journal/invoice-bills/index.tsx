import React, { useMemo } from 'react'
import { CoreInvoiceBills } from '@odoo/journal'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreInvoiceBills />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
