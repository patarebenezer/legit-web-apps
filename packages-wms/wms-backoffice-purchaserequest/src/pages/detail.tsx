/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Box,
  Grid,
  Typography,
  Chip,
  TextField,
  Backdrop,
  CircularProgress,
  Breadcrumbs,
  Stack
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import columnsDetail from './columnsDetail'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { useGetDetailPurchaseRequest } from 'src/hooks'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/purchase-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Order Request</Typography>
  </Link>,
  <Link key='3' href='/wms/purchase-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Purchase Request</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Purchase Request
  </Typography>
]

type IProps = {
  purchaseRequestId: string
}

interface IFormInput {
  purchaseRequestId: string
  purchaseRequestCode: string
  purchaseRequestDate: string
  requiredDate: string
  additionalInfo: string
  purchaseRequestStatus: string
  notes: string | null
  notesDate: string | null
  notesBy: string | null
  masterWarehouse: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
  }
}

const DetailPurchaseRequest: React.FC<IProps> = props => {
  const { purchaseRequestId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()
  const { setValue, watch, register } = useForm<IFormInput>({
    defaultValues: {
      purchaseRequestStatus: ''
    }
  })

  /* Queries */
  const dataDetailPurchaseRequest = useGetDetailPurchaseRequest({ purchaseRequestId })
  const {
    data: detailPurchaseRequest,
    isSuccess: isGetDetailPurchaseRequestSuccess,
    isFetching: fetchingDataDetail,
    isError,
    isLoading
  } = dataDetailPurchaseRequest

  /* Effects */
  useEffect(() => {
    if (isGetDetailPurchaseRequestSuccess) {
      setValue('purchaseRequestCode', detailPurchaseRequest?.data?.data?.purchaseRequestCode)
      setValue('masterWarehouse', detailPurchaseRequest?.data?.data?.masterWarehouse)
      setValue('purchaseRequestStatus', detailPurchaseRequest?.data?.data?.purchaseRequestStatus)
      setValue('notes', detailPurchaseRequest?.data?.data?.notes)
      setValue('notesBy', detailPurchaseRequest?.data?.data?.notesBy)
      setValue('notesDate', detailPurchaseRequest?.data?.data?.notesDate)
      setValue('purchaseRequestDate', detailPurchaseRequest.data.data.purchaseRequestDate)
      setValue('additionalInfo', detailPurchaseRequest.data.data.additionalInfo)
      setValue('requiredDate', dayjs(detailPurchaseRequest.data.data.requiredDate).format('DD MMM YYYY'))
    }
  }, [detailPurchaseRequest, isGetDetailPurchaseRequestSuccess, setValue])

  const [notesBy, notes, notesDate, purchaseRequestStatus] = watch([
    'notesBy',
    'notes',
    'notesDate',
    'purchaseRequestStatus'
  ])

  /* Render Functions */
  const renderStatus = (status: string) => {
    const lowerCase = status.toLocaleLowerCase()
    switch (lowerCase) {
      case 'new':
        return <Chip size='small' label='New' color='info' />
      case 'draft':
        return <Chip size='small' label='Draft' color='primary' />
      case 'withdraw':
        return <Chip size='small' label='Withdraw' color='error' />
      case 'authorized':
        return <Chip size='small' label='Authorized' color='success' />
      default:
        return <Chip size='small' label={status} color='secondary' />
    }
  }

  if (!isGetDetailPurchaseRequestSuccess) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      {fetchingDataDetail && (
        <Backdrop sx={{ color: '#fff', zIndex: theme => theme.zIndex.drawer + 1 }} open={fetchingDataDetail}>
          <CircularProgress color='primary' />
        </Backdrop>
      )}
      <Card>
        <CardHeader title='Purchase Request Detail' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PR Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography fontWeight={500}> {watch('purchaseRequestCode') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {renderStatus(watch('purchaseRequestStatus'))}
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Revision Note</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {' '}
                  {notes !== '' && notesDate !== '' && notesBy !== ''
                    ? `${dayjs(notesDate).format(
                        'DD MMM YYYY'
                      )} This Request has been ${purchaseRequestStatus} by ${notesBy} note that : ${notes}`
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PR Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography fontWeight={500}> {dayjs().format('DD MMM YYYY')}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Fullfilment Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>-</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PR Branch</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography fontWeight={500}>{watch('masterWarehouse.masterWarehouseName') || '-'}</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={5} sx={{ mb: 5 }}>
            <Grid item xs={12} sm={5}>
              <TextField
                className='form-control'
                label='Required Date'
                color='primary'
                {...register('requiredDate', {
                  required: 'Required Date is required'
                })}
                disabled
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                label='Additional Info'
                id='outlined-search'
                InputLabelProps={{ shrink: true }}
                className='form-control'
                {...register('additionalInfo', {
                  required: 'Additional Info is required'
                })}
                fullWidth
                disabled
              />
            </Grid>
          </Grid>

          <Grid item xs={12}>
            <Typography variant='h6' mb={3}>
              Order Details
            </Typography>

            <MaterialReactTable
              columns={columnsDetail()}
              data={detailPurchaseRequest.data.data.productList ?? []}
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
                showAlertBanner: isError
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
          </Grid>
          <Box>
            <Box display='flex' justifyContent='flex-end' columnGap={4} mt={5}>
              <LoadingButton
                size='large'
                variant='outlined'
                loading={isNavigatingBack}
                onClick={() => {
                  router.back()
                  setIsNavigatingBack(true)
                }}
              >
                Back
              </LoadingButton>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailPurchaseRequest
