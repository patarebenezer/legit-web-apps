import React, { FC, useMemo } from 'react'
import { CoreEditTokenPage } from '@backoffice/token'

type IProps = {
  tokenId: string
}

const MainDetail: FC<IProps> = props => {
  const { tokenId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditTokenPage tokenId={tokenId} />
      </>
    )
  }, [tokenId])
  return RenderMain
}

export default MainDetail
