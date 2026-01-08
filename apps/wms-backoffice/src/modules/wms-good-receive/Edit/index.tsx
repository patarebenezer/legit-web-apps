import React, { useMemo } from 'react'
import { CoreEditGoodReceivePage } from '@wms-backoffice/good-receive'

type IProps = {
  purchaseOrderId: string
}

const MainComponent: React.FC<IProps> = props => {
  const { purchaseOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditGoodReceivePage purchaseOrderId={purchaseOrderId} />
      </>
    )
  }, [purchaseOrderId])

  return <>{RenderMain}</>
}

export default MainComponent
