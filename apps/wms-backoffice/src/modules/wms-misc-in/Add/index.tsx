import React, { useMemo } from 'react'
import { CoreAddMiscInPage } from '@wms-backoffice/misc-in'

type IProps = {
  dynamicRoute: string
}

const MainComponent: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddMiscInPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
