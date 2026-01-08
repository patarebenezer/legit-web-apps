import React, { useMemo } from 'react'
import { CoreGoodReceivePageEdit } from '@wms-backoffice/gr-multi'

type IProps = {
  purchaseOrderId: string
}

const MainComponent: React.FC<IProps> = props => {
  const { purchaseOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGoodReceivePageEdit purchaseOrderId={purchaseOrderId} />
      </>
    )
  }, [purchaseOrderId])

  return <>{RenderMain}</>
}

export default MainComponent
