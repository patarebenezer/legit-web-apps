import React, { FC, useMemo } from 'react'
import { CoreDetailTransferPicklistPage } from '@wms-backoffice/transfer-picklist'

type IProps = {
  transferRequestId: string
}

const MainDetail: FC<IProps> = props => {
  const { transferRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailTransferPicklistPage transferRequestId={transferRequestId} />
      </>
    )
  }, [transferRequestId])
  return RenderMain
}

export default MainDetail
