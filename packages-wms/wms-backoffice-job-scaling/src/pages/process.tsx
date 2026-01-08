/* React Imports */
import React, { useState, useEffect } from 'react'

/* Third Party Imports */
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { DetailPage, ProcessPage } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

interface IProps {
  jobOrderId: string
}

const MainPage: React.FC<IProps> = props => {
  const { jobOrderId } = props

  /* States */
  const [jobScalingId, setJobScalingId] = useState('')
  const [selectedJobOrderMasterProductId, setSelectedJobOrderMasterProductId] = useState('')

  /* Hooks */
  const dispatch = useAppDispatch()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <>
      {selectedJobOrderMasterProductId ? (
        <ProcessPage {...{ jobScalingId, selectedJobOrderMasterProductId, setSelectedJobOrderMasterProductId }} />
      ) : (
        <DetailPage {...{ jobOrderId, setJobScalingId, setSelectedJobOrderMasterProductId }} />
      )}
    </>
  )
}

export default MainPage
