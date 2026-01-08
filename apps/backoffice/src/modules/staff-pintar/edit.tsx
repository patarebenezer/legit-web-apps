import React, { useMemo } from 'react'
import { CoreEditStaffPintarPage } from '@backoffice/staff-pintar'

const EditComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreEditStaffPintarPage />
  }, [])
  return RenderMain
}

export default EditComponent
