import React, { FC, useMemo } from 'react'
import { CorePettyCashPageAdd } from '@wms-backoffice/petty-cash'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePettyCashPageAdd dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])
  return RenderMain
}

export default MainAdd
