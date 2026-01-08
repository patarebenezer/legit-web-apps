/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Stack, Breadcrumbs, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useReturnInContext } from 'src/hooks'
import { MainDetailPage, ProcessDetailPage } from 'src/components'

/* Type Imports */
import type { IProps } from './types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/return-in'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Stock In
    </Typography>
  </Link>,
  <Link passHref href='/wms/return-in'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Return In
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Return In Detail
  </Typography>
]

const EditPageWrapper: React.FC<IProps> = props => {
  const { transferReturnId } = props

  /* Hooks */
  const { selectedProduct, setTransferReturnId } = useReturnInContext()

  /* Effects */
  useEffect(() => setTransferReturnId(transferReturnId), [setTransferReturnId, transferReturnId])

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
