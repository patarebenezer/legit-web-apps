import React, { FC, useMemo } from 'react'
import { CorePettyCashPageDetail } from '@wms-backoffice/petty-cash'

type IProps = {
  pettyCashId: string
}

const MainDetail: FC<IProps> = props => {
  const { pettyCashId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePettyCashPageDetail pettyCashId={pettyCashId} />
      </>
    )
  }, [pettyCashId])
  return RenderMain
}

export default MainDetail
