import React, { FC, useMemo } from 'react'
import { CoreUpdateTransferPicklistPage } from '@wms-backoffice/transfer-picklist'

type IProps = {
  transferRequestId: string
}

const MainUpate: FC<IProps> = props => {
  const { transferRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateTransferPicklistPage transferRequestId={transferRequestId} />
      </>
    )
  }, [transferRequestId])
  return RenderMain
}

export default MainUpate
