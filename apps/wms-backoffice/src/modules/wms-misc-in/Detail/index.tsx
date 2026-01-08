import React, { FC, useMemo } from 'react'
import { CoreDetailMiscInPage } from '@wms-backoffice/misc-in'

interface IProps {
  miscInId: string
}

const MainDetail: FC<IProps> = props => {
  const { miscInId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailMiscInPage miscInId={miscInId} />
      </>
    )
  }, [miscInId])

  return RenderMain
}

export default MainDetail
