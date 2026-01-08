import React, { useMemo } from 'react'
import { CoreUpdateTransferInPage } from '@wms-backoffice/transfer-in'

type IProps = {
  transferOutId: string
}

const MainComponent: React.FC<IProps> = props => {
  const { transferOutId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateTransferInPage transferOutId={transferOutId} />
      </>
    )
  }, [transferOutId])

  return <>{RenderMain}</>
}

export default MainComponent
