import React, { useMemo } from 'react'
import { CoreSOHead } from '@odoo/sales-order'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreSOHead />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
