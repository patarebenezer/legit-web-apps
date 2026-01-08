import React, { FC, useMemo } from 'react'
import { CoreUpdateTransferOutPage } from '@wms-backoffice/transfer-out'

type IProps = {
  transferOutId: string
}

const MainUpate: FC<IProps> = props => {
  const { transferOutId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateTransferOutPage transferOutId={transferOutId} />
      </>
    )
  }, [transferOutId])
  return RenderMain
}

export default MainUpate
