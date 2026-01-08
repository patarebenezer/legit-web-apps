/* React Importd */
import React, { FC, useEffect, useCallback, useState } from 'react'
import Link from 'next/link'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Typography,
  Breadcrumbs,
  Stack,
  CardContent,
  Grid,
  Box,
  TextField,
  Button,
  Chip,
  InputAdornment,
  IconButton
} from '@mui/material'
import { NavigateNext, SearchOutlined, Close } from '@mui/icons-material'

/* Third Party Imports */
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import dayjs from 'dayjs'
import MaterialReactTable from 'material-react-table'

/* Custom Package Imports */
import { useGetDetailSalesOrder, useGetProductList } from 'src/hooks'
import columnsDetail from './columnsDetail'

/* Types Imports */
import { IProductList } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-picklist'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Sales
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-picklist'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Sales Order Picklist
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Sales Order Picklist
  </Typography>
]

interface IProps {
  salesOrderId: string
}

type IFormDetail = {
  additionalInfo: string
  productList: IProductList[]
}

const ProcessSalesOrderPicklist: FC<IProps> = props => {
  const { salesOrderId } = props
  const router = useRouter()

  /** States */
  const [searchItems, setSearchItems] = useState<string>('')

  // Queries
  const dataDetailSalesPicklist = useGetDetailSalesOrder({ salesOrderId })
  const { data: detailSalesPicklistData, isSuccess: isSuccessGetDetail } = dataDetailSalesPicklist

  const dataProductList = useGetProductList({
    salesOrderId,
    pickListId: null
  })
  const { data: productList, isLoading, isError, isFetching } = dataProductList

  // UseForm
  const { watch, setValue } = useForm<IFormDetail>({
    defaultValues: {
      additionalInfo: '',
      productList: [
        {
          productId: 0,
          masterProductId: 0,
          productName: '',
          productCode: '',
          productInventoryId: '',
          unitOfMeasure: '',
          qtyRequest: 0,
          qtyPicked: 0,
          qtyPick: 0,
          qtyAvailable: 0,
          location: '',
          expiredDate: ''
        }
      ]
    }
  })

  // Side Effect
  useEffect(() => {
    if (isSuccessGetDetail) {
      setValue('additionalInfo', detailSalesPicklistData.data.additionalInfo || '')
    }
  }, [detailSalesPicklistData?.data.additionalInfo, isSuccessGetDetail, setValue])

  /** Functions */
  const onClickAdd = useCallback((row: IProductList) => {
    console.log(row)
  }, [])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Sales Order Picklist' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 8 }}>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>SO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.salesOrderNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Cust Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.customerName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Po Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.purchaseOrderNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Cust Code</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.customerCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Sales Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {isSuccessGetDetail ? dayjs(detailSalesPicklistData?.data.salesDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.masterWarehouseName || ''}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {isSuccessGetDetail ? (
                  <Chip label={detailSalesPicklistData?.data.status} color='primary' />
                ) : (
                  <Typography>{'-'}</Typography>
                )}
              </Box>
            </Grid>
          </Grid>
          <TextField label='Additional Info' value={watch('additionalInfo') || ''} fullWidth disabled />
          <Typography sx={{ fontSize: 'small', textAlign: 'right', mt: 1, mr: 4, mb: 5 }}>
            {watch('additionalInfo').length} / 120
          </Typography>
          <Grid container spacing={4} direction='row' justifyContent={'space-between'} alignItems='center'>
            <Grid item xs={12} md={8}>
              <Typography variant='h6'>Order Details</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                placeholder='Search Item'
                onChange={e => {
                  setSearchItems(e.target.value)
                }}
                fullWidth
                value={searchItems}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <SearchOutlined />
                    </InputAdornment>
                  ),
                  endAdornment: searchItems ? (
                    <IconButton
                      onClick={() => {
                        setSearchItems('')
                      }}
                    >
                      <Close />
                    </IconButton>
                  ) : undefined
                }}
              />
            </Grid>
          </Grid>
          <Grid item mb={5}>
            <MaterialReactTable
              columns={columnsDetail(onClickAdd)}
              data={
                productList?.data.filter(
                  el =>
                    el.productName.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase()) ||
                    el.productCode.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase())
                ) ?? []
              }
              rowNumberMode='static'
              initialState={{ columnVisibility: { action: false } }}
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
              muiTableContainerProps={{ sx: { maxHeight: '600px', mt: 5 } }}
            />
          </Grid>
          <Grid display='flex' justifyContent='flex-end' gap={3}>
            <Grid item>
              <Button variant='outlined' onClick={() => router.push('/wms/sales-order-picklist')}>
                Back
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default ProcessSalesOrderPicklist
