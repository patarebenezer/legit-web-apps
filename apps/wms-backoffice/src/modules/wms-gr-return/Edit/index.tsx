import React, { useMemo } from 'react'
import { CoreGoodReceiveReturnPageEdit } from '@wms-backoffice/gr-return'

type IProps = {
  goodsReceiveId: string
}

const MainComponent: React.FC<IProps> = props => {
  const { goodsReceiveId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGoodReceiveReturnPageEdit goodsReceiveId={goodsReceiveId} />
      </>
    )
  }, [goodsReceiveId])

  return <>{RenderMain}</>
}

export default MainComponent
