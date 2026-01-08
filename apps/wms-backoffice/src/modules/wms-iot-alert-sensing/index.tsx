import React, { useMemo } from 'react'
import { CoreIoTAlertSensingPage } from '@wms-backoffice/iot-alert-sensing'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreIoTAlertSensingPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
