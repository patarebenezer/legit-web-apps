import React, { FC, useMemo } from 'react'
import { CoreEditWidgetPage } from '@backoffice/widget'

type IProps = {
  widgetId: number
}

const MainDetail: FC<IProps> = props => {
  const { widgetId } = props

  const RenderMain = useMemo(() => {
    return <CoreEditWidgetPage widgetId={widgetId} />
  }, [widgetId])
  return RenderMain
}

export default MainDetail
