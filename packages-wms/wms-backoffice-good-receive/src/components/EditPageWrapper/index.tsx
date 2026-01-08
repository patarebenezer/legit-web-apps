/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Stack, Breadcrumbs, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { MainDetailPage, ProductDetailPage, FormPage } from 'src/components'
import { useProductContext } from 'src/hooks'

/* Type Imports */
import type { IProps } from './types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/good-receive' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock In</Typography>
  </Link>,
  <Link key='3' href='/wms/good-receive' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Goods Receive</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Goods Receive Detail
  </Typography>
]

const EditPageWrapper: React.FC<IProps> = props => {
  const { purchaseOrderId } = props

  /* Hooks */
  const { selectedProduct, setPurchaseOrderId, goodsReceiveFormPageMode } = useProductContext()

  /* Effects */
  useEffect(() => setPurchaseOrderId(purchaseOrderId), [setPurchaseOrderId, purchaseOrderId])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      {goodsReceiveFormPageMode ? <FormPage /> : selectedProduct ? <ProductDetailPage /> : <MainDetailPage />}
    </Stack>
  )
}

export default EditPageWrapper
