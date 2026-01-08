import React, { FC, useMemo } from 'react'
import { CoreDetailTransferPicklistPage } from '@wms-backoffice/inhouse-transfer-picklist'

type IProps = {
  transferInhouseRequestId: string
}

const MainUpdate: FC<IProps> = props => {
  const { transferInhouseRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailTransferPicklistPage transferInhouseRequestId={transferInhouseRequestId} />
      </>
    )
  }, [transferInhouseRequestId])
  return RenderMain
}

export default MainUpdate
