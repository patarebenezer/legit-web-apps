/* React Imports */
import React, { useEffect, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Typography,
  Breadcrumbs,
  Stack,
  InputAdornment,
  IconButton
} from '@mui/material'
import { NavigateNext, SearchOutlined, Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import dayjs from 'dayjs'
import Link from 'next/link'
import MaterialReactTable from 'material-react-table'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'

/* Custom Imports */
import columnsDetail from './columnsDetail'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { renderStatus, formatSentence } from 'src/utils'
import { useGetDetailInHouseTransferPickList, useGetProductList } from 'src/hooks'

/* Types Imports */
import type { IListProduct } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/inhouse-transfer-picklist'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      In House Transfer
    </Typography>
  </Link>,
  <Link passHref href='/wms/inhouse-transfer-picklist'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      In House Transfer Picklist
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail In House Transfer Picklist
  </Typography>
]

type IProps = {
  transferInhouseRequestId: string
}

type IFormDetail = {
  additionalInfo: string
  productList: IListProduct[]
}

const DetailInhouseTransferPickList: React.FC<IProps> = props => {
  /* Params */
  const { transferInhouseRequestId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [isNavigateBack, setIsNavigateBack] = useState<boolean>(false)
  const [searchItems, setSearchItems] = useState<string>('')

  const { watch, setValue } = useForm<IFormDetail>({
    defaultValues: {
      additionalInfo: '',
      productList: [
        {
          productId: 0,
          masterProductId: 0,
          productCode: '',
          productInventoryId: '',
          productName: '',
          qtyAvailable: 0,
          qtyPick: 0,
          qtyPicked: 0,
          qtyRequest: 0,
          unitOfMeasure: ''
        }
      ]
    }
  })

  /* Queries */
  const dataDetailInHouseTransferPickList = useGetDetailInHouseTransferPickList({ transferInhouseRequestId })
  const { data: detailInHouseTransferPickList, isSuccess: isSuccessGetDetail } = dataDetailInHouseTransferPickList

  const dataProductList = useGetProductList({
    transferInhouseRequestId,
    pickListId: null
  })
  const { data: productList, isSuccess: isProductListFetchingSuccess, isError, isLoading, isFetching } = dataProductList

  /* Side Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isSuccessGetDetail) {
      setValue('additionalInfo', detailInHouseTransferPickList.data.additionalInfo || '')
    }
  }, [detailInHouseTransferPickList?.data.additionalInfo, isSuccessGetDetail, setValue])

  useEffect(() => {
    if (isProductListFetchingSuccess) {
      setValue('productList', productList.data)
    }
  }, [isProductListFetchingSuccess, productList, setValue])

  /** Functions */
  const onClickAdd = useCallback((row: IListProduct) => {
    console.log(row)
  }, [])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail In House Transfer PickList' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 8 }}>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>IH Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailInHouseTransferPickList?.data.transferInhouseCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Origin</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailInHouseTransferPickList
                    ? formatSentence(detailInHouseTransferPickList.data.warehouseLocationFromName)
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Transfer Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailInHouseTransferPickList
                    ? dayjs(detailInHouseTransferPickList.data.transferDate).format('DD MMM YYYY')
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailInHouseTransferPickList?.data.masterWarehouseCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Destination</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailInHouseTransferPickList
                    ? formatSentence(detailInHouseTransferPickList.data.warehouseLocationToName)
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {detailInHouseTransferPickList ? (
                  renderStatus(detailInHouseTransferPickList.data.status)
                ) : (
                  <Typography>-</Typography>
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
          <Grid item>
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
          <Grid display='flex' justifyContent='flex-end' gap={3} mt={5}>
            <Grid item>
              <LoadingButton
                loading={isNavigateBack}
                variant='outlined'
                onClick={() => {
                  setIsNavigateBack(true)
                  router.back()
                }}
              >
                Back
              </LoadingButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailInhouseTransferPickList
