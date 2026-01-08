import React, { useMemo } from 'react'
import { CoreTransferInvestigatePageDetail } from '@wms-backoffice/transfer-investigate'

type IProps = {
  transferInvestigateId: string
}

const DetailComponent: React.FC<IProps> = props => {
  const { transferInvestigateId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferInvestigatePageDetail transferInvestigateId={transferInvestigateId} />
      </>
    )
  }, [transferInvestigateId])

  return <>{RenderMain}</>
}

export default DetailComponent
