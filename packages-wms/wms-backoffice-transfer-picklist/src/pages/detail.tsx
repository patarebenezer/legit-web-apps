/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import { LoadingButton } from '@mui/lab'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Typography,
  Chip,
  Breadcrumbs,
  Stack,
  Box,
  TextField,
  IconButton,
  InputAdornment
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, SearchOutlined, Close } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import columnsDetail from './columnsDetail'
import MaterialReactTable from 'material-react-table'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { formatSentence } from 'src/utils'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useGetDetailTransferPicklist, useGetProductList } from 'src/hooks'

/* Type Imports */
import type { IDataDetail } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-picklist' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock Out</Typography>
  </Link>,
  <Link key='3' href='/wms/transfer-picklist' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Transfer Picklist</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Transfer Picklist
  </Typography>
]

type IProps = {
  transferRequestId: string
}

const DetailTransferPicklist: React.FC<IProps> = props => {
  const { transferRequestId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [searchItems, setSearchItems] = useState<string>('')

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { setValue, watch } = useForm<IDataDetail>()

  /* Queries */
  const dataDetailTransferPicklist = useGetDetailTransferPicklist({ transferRequestId })
  const productListTransferReq = useGetProductList({ transferRequestId, picklistId: null })
  const { data: detailTransferPicklist, isSuccess: isGetDetailTransferPicklistSuccess } = dataDetailTransferPicklist
  const {
    data: dataProductList,
    isSuccess: isSuccessProductList,
    isError,
    isFetching,
    isLoading
  } = productListTransferReq

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isGetDetailTransferPicklistSuccess) {
      const res = detailTransferPicklist?.data?.data
      setValue('originMasterWarehouse', res.originMasterWarehouse)
      setValue('destinationMasterWarehouse', res.destinationMasterWarehouse)
      setValue('transferRequestStatus', res.transferRequestStatus)
      setValue('deliveryDate', res.deliveryDate)
      setValue('transferRequestCode', res.transferRequestCode)
      setValue('pickListDate', res.pickListDate)
      setValue('notes', res.notes)
    }
  }, [dataProductList?.data.data, detailTransferPicklist?.data?.data, isGetDetailTransferPicklistSuccess, setValue])

  if (!isGetDetailTransferPicklistSuccess && !isSuccessProductList) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Transfer Picklist' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 4 }}>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TR Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('transferRequestCode') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Origin</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('originMasterWarehouse.masterWarehouseName') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {watch('transferRequestStatus') ? (
                  <Chip size='small' label={formatSentence(watch('transferRequestStatus'))} color={'primary'} />
                ) : (
                  <Typography>-</Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Picklist Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dayjs(watch('pickListDate')).format('DD MMM YYYY') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Destination</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('destinationMasterWarehouse.masterWarehouseName') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Delivery Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dayjs(watch('deliveryDate')).format('DD MMM YYYY') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Remarks</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('notes') || '-'}</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <Typography variant='h6' mb={3}>
              Order Details
            </Typography>
            <Grid item xs={12} alignContent='end'>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 5 }}>
                <TextField
                  placeholder='Search Item'
                  onChange={e => {
                    setSearchItems(e.target.value)
                  }}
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
              </Box>
            </Grid>
            <Grid item>
              <MaterialReactTable
                columns={columnsDetail()}
                data={
                  dataProductList?.data.data.productList.filter(
                    el =>
                      el.productName.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase()) ||
                      el.productCode.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase())
                  ) ?? []
                }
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
                muiTableBodyCellProps={({ row }) => {
                  const { isWithdraw } = row.original
                  return {
                    sx: {
                      color: isWithdraw ? 'red' : undefined
                    }
                  }
                }}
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
          </Grid>
          <Grid display='flex' justifyContent='flex-end' gap={3} mt={5}>
            <Grid item>
              <LoadingButton
                variant='outlined'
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
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailTransferPicklist
