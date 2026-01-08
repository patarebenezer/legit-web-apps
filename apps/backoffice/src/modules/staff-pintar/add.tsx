import React, { useMemo } from 'react'
import { CoreAddStaffPintarPage } from '@backoffice/staff-pintar'

const AddComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddStaffPintarPage />
  }, [])
  return RenderMain
}

export default AddComponent
