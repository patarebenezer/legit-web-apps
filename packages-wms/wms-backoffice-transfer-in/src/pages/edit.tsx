/* React Imports */
import React, { useEffect } from 'react'

/* Third Party Imports */
import TransferInContextProvider from 'src/contexts/TransferInContextProvider'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { EditPageWrapper } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

interface IProps {
  transferOutId: string
}

const MainPage: React.FC<IProps> = props => {
  const { transferOutId } = props

  /* Hooks */
  const dispatch = useAppDispatch()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <TransferInContextProvider>
      <EditPageWrapper transferOutId={transferOutId} />
    </TransferInContextProvider>
  )
}

export default MainPage
