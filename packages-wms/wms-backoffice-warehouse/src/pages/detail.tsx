/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Breadcrumbs,
  Stack,
  Typography,
  FormControl,
  RadioGroup,
  Radio,
  FormControlLabel,
  Box
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import { useRouter } from 'next/router'
import { useGetDetailWarehouse, useGetTimezone } from 'src/hooks'
import Link from 'next/link'
import { LoadingButton } from '@mui/lab'

type IProps = {
  masterWarehouseId: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Warehouse
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Detail Warehouse
  </Typography>
]

const DetailWarehouse: React.FC<IProps> = props => {
  const { masterWarehouseId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()

  /* Queries */
  const dataDetailWarehouse = useGetDetailWarehouse({ masterWarehouseId })
  const { data: detailWarehouse, isSuccess } = dataDetailWarehouse

  const optionTimezone = useGetTimezone

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Warehouse' />
        <CardContent>
          <form>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Site'
                  fullWidth
                  disabled
                  value={detailWarehouse?.data.sites.sitesName || ''}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Management Code'
                  fullWidth
                  disabled
                  value={detailWarehouse?.data.managementCenter.managementName || ''}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  label='Brand Code'
                  fullWidth
                  disabled
                  value={detailWarehouse?.data.brand.brandName || ''}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  label='Warehouse Code'
                  fullWidth
                  disabled
                  value={detailWarehouse?.data.masterWarehouseCode || ''}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  label='Warehouse Name'
                  fullWidth
                  disabled
                  value={detailWarehouse?.data.masterWarehouseName || ''}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  label='Address'
                  fullWidth
                  disabled
                  value={detailWarehouse?.data.masterWarehouseAddress || ''}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  size='small'
                  label='Type'
                  fullWidth
                  disabled
                  value={detailWarehouse?.data.warehousePersona.warehousePersonaName || ''}
                />
              </Grid>
              <Grid item xs={12}>
                <Grid container spacing={5} sx={{ mb: 5 }}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      size='small'
                      label='Latitude'
                      fullWidth
                      disabled
                      value={detailWarehouse?.data.latitude || ''}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      size='small'
                      label='Longitude'
                      fullWidth
                      disabled
                      value={detailWarehouse?.data.longitude || ''}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      size='small'
                      label='Time Zone'
                      fullWidth
                      disabled
                      value={
                        detailWarehouse?.data.timezone
                          ? optionTimezone.find(value => value.value === detailWarehouse?.data.timezone)?.label
                          : ''
                      }
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body2'>Maintain Expired Date</Typography>
                <FormControl fullWidth>
                  <RadioGroup value={isSuccess ? detailWarehouse?.data.isMaintainExpiredDate : false}>
                    <Box sx={{ display: 'flex' }}>
                      <FormControlLabel value={true} disabled control={<Radio />} label='Yes' />
                      <FormControlLabel value={false} disabled control={<Radio />} label='No' />
                    </Box>
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body2'>Set as Customer</Typography>
                <FormControl fullWidth>
                  <RadioGroup value={isSuccess ? detailWarehouse?.data.isCustomer : false}>
                    <Box sx={{ display: 'flex' }}>
                      <FormControlLabel value={true} disabled control={<Radio />} label='Yes' />
                      <FormControlLabel value={false} disabled control={<Radio />} label='No' />
                    </Box>
                  </RadioGroup>
                </FormControl>
              </Grid>
              {isSuccess && detailWarehouse?.data.isCustomer && (
                <Grid item xs={6}>
                  <TextField
                    size='small'
                    label='COA Customer'
                    fullWidth
                    disabled
                    value={`${detailWarehouse?.data.accountCode} - ${detailWarehouse?.data.accountName}` || ''}
                  />
                </Grid>
              )}
              {detailWarehouse?.data.warehouseList
                .sort((a, b) => a.warehouseTypeId - b.warehouseTypeId)
                .map((warehouse, index) => (
                  <Grid key={index} item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
                    <TextField
                      size='small'
                      label='Stock Location'
                      fullWidth
                      disabled
                      value={`${warehouse.warehouseName}`}
                    />
                  </Grid>
                ))}
            </Grid>
            <Grid display='flex' justifyContent='flex-end'>
              <Grid item>
                <LoadingButton
                  variant='contained'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                >
                  Back
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailWarehouse
