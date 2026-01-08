/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Stack, Breadcrumbs, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import { MainDetailPage, ProcessDetailPage } from 'src/components'
import Link from 'next/link'
import { useTransferInContext } from 'src/hooks'

/* Type Imports */
import { IProps } from './types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/transfer-in'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Stock In
    </Typography>
  </Link>,
  <Link passHref href='/wms/transfer-in'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Transfer In
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Transfer In Detail
  </Typography>
]

const EditPageWrapper: React.FC<IProps> = props => {
  const { transferOutId } = props

  /* Hooks */
  const { selectedProduct, setTransferOutId } = useTransferInContext()

  /* Effects */
  useEffect(() => setTransferOutId(transferOutId), [setTransferOutId, transferOutId])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      {selectedProduct ? <ProcessDetailPage /> : <MainDetailPage />}
    </Stack>
  )
}

export default EditPageWrapper
