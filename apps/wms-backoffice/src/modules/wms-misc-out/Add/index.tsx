import React, { useMemo } from 'react'
import { CoreAddMiscOutPage } from '@wms-backoffice/misc-out'

type IProps = {
  dynamicRoute: string
}

const MainComponent: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddMiscOutPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
