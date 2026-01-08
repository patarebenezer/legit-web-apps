import React, { FC, useMemo } from 'react'
import { CoreBundleWidgetPage } from '@backoffice/widget'

type IProps = {
  widgetId: number
  widgetDetailId: number
}

const MainDetail: FC<IProps> = props => {
  const { widgetId, widgetDetailId } = props

  const RenderMain = useMemo(() => {
    return <CoreBundleWidgetPage widgetId={widgetId} widgetDetailId={widgetDetailId} />
  }, [widgetId, widgetDetailId])
  return RenderMain
}

export default MainDetail
