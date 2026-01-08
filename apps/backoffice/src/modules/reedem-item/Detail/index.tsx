import React, { FC, useMemo } from 'react'
import { CoreEditReedemItemPage } from '@backoffice/reedemitem'

type IProps = {
  reedemItemId: string
}

const MainDetail: FC<IProps> = props => {
  const { reedemItemId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditReedemItemPage reedemItemId={reedemItemId} />
      </>
    )
  }, [reedemItemId])
  return RenderMain
}

export default MainDetail
