import React, { FC, useMemo } from 'react'
import { CoreMemorialJournalDetail } from '@odoo/journal'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreMemorialJournalDetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
