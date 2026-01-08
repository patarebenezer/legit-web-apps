import React, { FC, useMemo } from 'react'
import { CoreRecipeAdd } from '@wms-backoffice/recipe'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return <CoreRecipeAdd dynamicRoute={dynamicRoute} />
  }, [dynamicRoute])
  return RenderMain
}

export default MainAdd
