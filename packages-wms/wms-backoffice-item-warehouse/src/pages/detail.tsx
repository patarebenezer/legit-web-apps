/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Grid, TextField, Breadcrumbs, Stack, Typography } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'

/* Next Imports */
import { useRouter } from 'next/router'
import Link from 'next/link'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useDetailItemWarehouse } from 'src/hooks'

type IProps = {
  productWhId: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Item Warehouse
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Details Item Warehouse
  </Typography>
]

const DetailItemWarehouse: React.FC<IProps> = props => {
  const { productWhId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()

  /* Queries */
  const { data: detailItemWarehouse } = useDetailItemWarehouse({ productWhId })

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Details Item Warehouse' />
        <CardContent>
          <form>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Item Code'
                  fullWidth
                  value={detailItemWarehouse?.data.productCode || ''}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Item Name'
                  fullWidth
                  value={detailItemWarehouse?.data.productName || ''}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='UOM'
                  fullWidth
                  value={detailItemWarehouse?.data.qtyUnit || ''}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Price Unit'
                  fullWidth
                  value={detailItemWarehouse?.data.averagePrice}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Par Stock'
                  fullWidth
                  value={detailItemWarehouse?.data.parStock}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Current SOH'
                  fullWidth
                  value={detailItemWarehouse?.data.currentSOH}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  label='Warehouse Code'
                  fullWidth
                  value={detailItemWarehouse?.data.masterWarehouseCode || ''}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  label='Warehouse Name'
                  fullWidth
                  value={detailItemWarehouse?.data.masterWarehouseName || ''}
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>
            <Grid display='flex' justifyContent='flex-end' gap={3}>
              <Grid item>
                <LoadingButton
                  variant='outlined'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                >
                  Cancel
                </LoadingButton>
              </Grid>
              <Grid item></Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailItemWarehouse
