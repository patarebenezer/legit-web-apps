import React, { useMemo } from 'react'
import { CorePayment } from '@odoo/ap-outstanding'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePayment />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
