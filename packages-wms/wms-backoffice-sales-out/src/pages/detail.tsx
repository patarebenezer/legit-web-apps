/* React Imports */
import React, { FC, useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, Typography, Breadcrumbs, Stack, CardContent, Grid, Box, Button, Chip } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'

/* THIRD Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import MaterialReactTable from 'material-react-table'
import dayjs from 'dayjs'

/* CUSTOM Package Imports */
import { useGetDetailSalesOrderOut } from 'src/hooks'
import columnsDetail from './columnsDetail'
import { formatSentence } from 'src/utils'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-out'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Sales
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-out'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Sales Order Out
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Sales Order Out
  </Typography>
]

interface IProps {
  salesOrderOutId: string
}

const DetailSalesOrderOut: FC<IProps> = props => {
  const { salesOrderOutId } = props
  const router = useRouter()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  // Queries
  const dataDetailSalesOrderOut = useGetDetailSalesOrderOut({ salesOrderOutId })
  const {
    data: detailSalesOutData,
    isSuccess: isSuccessGetDetail,
    isError,
    isLoading,
    isFetching
  } = dataDetailSalesOrderOut

  /** Render Functions */
  const renderStatus = (status: string) => {
    switch (formatSentence(status)) {
      case 'Ready To Pack':
        return <Chip size='small' label='Ready To Pack' color='primary' />
      case 'Shipped':
        return <Chip size='small' label='Shipped' color='primary' />
      default:
        return <Chip size='small' label={formatSentence(status)} color='secondary' />
    }
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Sales Order Out' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 8 }}>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>SO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesOutData?.data.salesOrderNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Cust Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesOutData?.data.customerName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesOutData?.data.purchaseOrderNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>ST Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesOutData?.data.shippingTrackingNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Cust Code</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesOutData?.data.customerCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesOutData?.data.masterWarehouseName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {isSuccessGetDetail ? (
                  renderStatus(detailSalesOutData?.data.salesOrderOutStatus)
                ) : (
                  <Typography>{'-'}</Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Sales Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {isSuccessGetDetail ? dayjs(detailSalesOutData?.data.salesDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Typography variant='h6' mb={3} sx={{ mt: 4, mb: 3 }}>
            List
          </Typography>
          <Grid item mb={5}>
            <MaterialReactTable
              columns={columnsDetail()}
              data={detailSalesOutData?.data.salesOrderProductList ?? []}
              rowNumberMode='static'
              manualFiltering
              enablePagination={false}
              enableTopToolbar={false}
              enableSorting={false}
              enableColumnActions={false}
              enableBottomToolbar={false}
              manualSorting
              enableStickyHeader
              enableStickyFooter
              muiTableBodyRowProps={() => ({
                sx: {
                  backgroundColor: '#FFFFFF',
                  cursor: 'pointer'
                }
              })}
              muiTableHeadRowProps={() => ({
                sx: {
                  backgroundColor: '#F5F5F7'
                }
              })}
              muiToolbarAlertBannerProps={
                isError
                  ? {
                      color: 'error',
                      children: 'Error loading data'
                    }
                  : undefined
              }
              state={{
                isLoading,
                showAlertBanner: isError,
                showProgressBars: isFetching
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
          </Grid>
          <Grid display='flex' justifyContent='flex-end' gap={3}>
            <Grid item>
              <Button
                size='large'
                variant='outlined'
                disabled={isNavigatingBack}
                onClick={() => {
                  router.back()
                  setIsNavigatingBack(true)
                }}
              >
                Back
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailSalesOrderOut
