import React, { FC, useMemo } from 'react'
import { CoreDetailTransferOutPage } from '@wms-backoffice/transfer-out'

type IProps = {
  transferOutId: string
}

const MainDetail: FC<IProps> = props => {
  const { transferOutId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailTransferOutPage transferOutId={transferOutId} />
      </>
    )
  }, [transferOutId])
  return RenderMain
}

export default MainDetail
