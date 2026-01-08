import React, { FC, useMemo } from 'react'
import { CoreUpdateTransferPicklistPage } from '@wms-backoffice/inhouse-transfer-picklist'

type IProps = {
  transferInhouseRequestId: string
}

const MainUpdate: FC<IProps> = props => {
  const { transferInhouseRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateTransferPicklistPage transferInhouseRequestId={transferInhouseRequestId} />
      </>
    )
  }, [transferInhouseRequestId])
  return RenderMain
}

export default MainUpdate
