import React, { FC, useMemo } from 'react'
import { CorePresaleTokenPage } from '@backoffice/token'
type IProps = {
  tokenId: string
}

const MainDetail: FC<IProps> = props => {
  const { tokenId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePresaleTokenPage tokenId={tokenId} />
      </>
    )
  }, [tokenId])
  return RenderMain
}

export default MainDetail
