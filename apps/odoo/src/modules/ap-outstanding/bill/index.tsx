import React, { useMemo } from 'react'
import { CoreBill } from '@odoo/ap-outstanding'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreBill />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
