/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Stack, Breadcrumbs, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useGetDetailTransferOut } from 'src/hooks'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { CKViewEditPage, OutletViewEditPage } from 'src/components'

type IProps = {
  transferOutId: string
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-out' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock Out</Typography>
  </Link>,
  <Link key='3' href='/wms/transfer-out' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Transfer Out</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Process Transfer Out
  </Typography>
]

const EditTransferOut: React.FC<IProps> = props => {
  const { transferOutId } = props

  /* Queries */
  const { data } = useGetDetailTransferOut({ transferOutId })

  /* Hooks */
  const dispatch = useAppDispatch()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      {data?.data.data.persona === 'WAREHOUSE' ? (
        <CKViewEditPage transferOutId={transferOutId} />
      ) : (
        <OutletViewEditPage transferOutId={transferOutId} />
      )}
    </Stack>
  )
}

export default EditTransferOut
