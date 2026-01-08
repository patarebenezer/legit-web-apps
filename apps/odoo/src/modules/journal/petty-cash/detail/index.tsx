import React, { FC, useMemo } from 'react'
import { CorePettyCashDetail } from '@odoo/journal'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CorePettyCashDetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
