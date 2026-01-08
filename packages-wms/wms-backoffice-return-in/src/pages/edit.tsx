/* React Imports */
import React, { useEffect } from 'react'

/* Third Party Imports */
import ReturnInContextProvider from 'src/contexts/ReturnInContextProvider'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { EditPageWrapper } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

interface IProps {
  transferReturnId: string
}

const MainPage: React.FC<IProps> = props => {
  const { transferReturnId } = props

  /* Hooks */
  const dispatch = useAppDispatch()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <ReturnInContextProvider>
      <EditPageWrapper transferReturnId={transferReturnId} />
    </ReturnInContextProvider>
  )
}

export default MainPage
