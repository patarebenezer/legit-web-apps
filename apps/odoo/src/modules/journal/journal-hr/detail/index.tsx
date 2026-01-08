import React, { FC, useMemo } from 'react'
import { CoreJournalHrDetail } from '@odoo/journal'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreJournalHrDetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
