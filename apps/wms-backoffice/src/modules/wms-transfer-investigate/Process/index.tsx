import React, { useMemo } from 'react'
import { CoreTransferInvestigatePageProcess } from '@wms-backoffice/transfer-investigate'

type IProps = {
  transferInvestigateId: string
}

const ProcessComponent: React.FC<IProps> = props => {
  const { transferInvestigateId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferInvestigatePageProcess transferInvestigateId={transferInvestigateId} />
      </>
    )
  }, [transferInvestigateId])

  return <>{RenderMain}</>
}

export default ProcessComponent
