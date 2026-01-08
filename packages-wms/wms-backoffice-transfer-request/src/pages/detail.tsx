/* React Imports */
import React, { useState, useEffect, useCallback } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Typography,
  TextField,
  Autocomplete,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  styled,
  tableCellClasses,
  Paper,
  Chip,
  Box,
  Breadcrumbs,
  Stack,
  Button
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { numericFormatter } from 'react-number-format'
import { ModalInformation } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { useGetDetailTransferRequest, usePutCancelTransaction } from 'src/hooks'

/* Type Imports */
import type { IListMasterWarehouse, IListProduct, IListUOM } from 'src/types'

const format = (value: number) =>
  numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',', decimalSeparator: '.' })

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Order Request</Typography>
  </Link>,
  <Link key='3' href='/wms/transfer-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Transfer Request</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Transfer Request
  </Typography>
]

interface IProps {
  transferRequestId: string
}

interface IFormInput {
  deliveryDate: string | null
  originMasterWarehouse: IListMasterWarehouse | null
  destinationMasterWarehouse: IListMasterWarehouse | null
  transferRequestCode: string | null
  transferRequestStatus: string | null
  productList: Array<{
    product: IListProduct | null
    uom?: IListUOM | null
    qty: number | ''
    qtyBaseUnitOfMeasure: number | null
    /** @default false */
    isWithdraw?: boolean
  }>
}

const DetailTransferRequest: React.FC<IProps> = props => {
  const { transferRequestId } = props

  /** Hooks */
  const dispatch = useAppDispatch()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isOpenModalInformation, setOpenModalInformation] = useState<boolean>(false)

  /* Hooks */
  const router = useRouter()
  const { control, setValue, watch } = useForm<IFormInput>({
    defaultValues: {
      deliveryDate: '',
      originMasterWarehouse: null,
      destinationMasterWarehouse: null,
      transferRequestCode: null,
      productList: [
        {
          product: null,
          uom: null,
          qty: '',
          qtyBaseUnitOfMeasure: null
        }
      ]
    }
  })

  const [transferRequestCode, destinationMasterWarehouse, productList] = watch([
    'transferRequestCode',
    'destinationMasterWarehouse',
    'productList'
  ])

  const { fields } = useFieldArray({ control, name: 'productList' })

  /* Queries */
  const dataDetailTransferRequest = useGetDetailTransferRequest({ transferRequestId })
  const { data: detailTransferRequest, isSuccess: isDetailTransferRequestFetchingSuccess } = dataDetailTransferRequest

  /** Mutations */
  const { mutateAsync: mutationCancel, isLoading: isLoadingCancel } = usePutCancelTransaction()

  /** Vars */
  const isNewStatus = detailTransferRequest?.data.transferRequestStatus === 'NEW'
  const isWithdrawStatus = detailTransferRequest?.data.transferRequestStatus === 'WITHDRAW'

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isDetailTransferRequestFetchingSuccess) {
      const responseData = detailTransferRequest?.data
      setValue('deliveryDate', responseData.deliveryDate ? dayjs(responseData.deliveryDate).format('DD MMM YYYY') : '-')
      setValue('transferRequestCode', responseData?.transferRequestCode)
      setValue('transferRequestStatus', responseData?.transferRequestStatus)
      setValue('originMasterWarehouse', responseData?.originMasterWarehouse)
      setValue('destinationMasterWarehouse', responseData?.destinationMasterWarehouse)

      const formattedProductList = responseData?.productList?.map(product => ({
        product: {
          productId: product.productId,
          productCode: product.productCode,
          productName: product.productName,
          baseUOM: product.baseUnitOfMeasure,
          masterProductId: product.masterProductId
        } as IListProduct,
        uom: {
          productId: product.productId,
          masterProductId: product.masterProductId,
          productName: product.productName,
          unitOfMeasureName: product.unitOfMeasure,
          conversionValue: product.conversionValue
        } as IListUOM,
        qty: product.qty,
        qtyBaseUnitOfMeasure: product.qtyBaseUnitOfMeasure,
        isWithdraw: product.isWithdraw
      }))

      setValue('productList', formattedProductList)
    }
  }, [setValue, isDetailTransferRequestFetchingSuccess, detailTransferRequest])

  /** Funtions */
  const onToggleModalInformation = useCallback(() => setOpenModalInformation(prev => !prev), [])

  const onCancelTransaction = useCallback(() => {
    mutationCancel(transferRequestId, {
      onSuccess(data) {
        if (data) {
          router.push('/wms/transfer-request')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Succes Cancelled Transaction'
            })
          )
        }
      },
      onError() {
        onToggleModalInformation()
      }
    })
  }, [dispatch, mutationCancel, onToggleModalInformation, router, transferRequestId])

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

  const renderNotes = () => {
    if (!detailTransferRequest?.data?.notes) {
      return <Typography flexBasis='70%'>-</Typography>
    }

    return (
      <Typography display='inline' marginLeft={3}>
        {detailTransferRequest?.data?.notesDate} This request has been withdrawn by{' '}
        {detailTransferRequest?.data?.notesBy} note that: {detailTransferRequest?.data?.notes}
      </Typography>
    )
  }

  if (!isDetailTransferRequestFetchingSuccess) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Transfer Request' />
        <CardContent>
          <form>
            <Grid container sx={{ ml: 4, mb: 7 }}>
              <Grid item xs={7}>
                <Grid container rowSpacing={2}>
                  <Grid item xs={6} display='flex' gap={2}>
                    <Box minWidth='125px' display='flex' justifyContent='space-between'>
                      <Typography color='#4C4E64AD' whiteSpace='nowrap'>
                        TR Number
                      </Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{transferRequestCode}</Typography>
                  </Grid>
                  <Grid item xs={6} display='flex' gap={2}>
                    <Box minWidth='125px' display='flex' justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Status</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    {isDetailTransferRequestFetchingSuccess &&
                      renderStatus(detailTransferRequest.data.transferRequestStatus)}
                  </Grid>
                  <Grid item xs={6} display='flex' gap={2}>
                    <Box minWidth='125px' display='flex' justifyContent='space-between'>
                      <Typography color='#4C4E64AD' whiteSpace='nowrap'>
                        Destination
                      </Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{destinationMasterWarehouse?.masterWarehouseName}</Typography>
                  </Grid>
                  <Grid item xs={6} display='flex' gap={2}>
                    <Box minWidth='125px' display='flex' justifyContent='space-between'>
                      <Typography color='#4C4E64AD' whiteSpace='nowrap'>
                        Submit Date
                      </Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{dayjs().format('DD MMM YYYY')}</Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={5}>
                <Grid container>
                  <Grid item xs={12} display='flex' gap={2}>
                    <Typography color='#4C4E64AD' whiteSpace='nowrap'>
                      Revision note
                    </Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                    {renderNotes()}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
            <Grid container spacing={2} sx={{ mb: 7 }}>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='deliveryDate'
                  rules={{ required: 'This is required' }}
                  defaultValue={null}
                  render={({ field }) => (
                    <TextField {...field} label='Delivery Date' InputLabelProps={{ shrink: true }} fullWidth disabled />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='originMasterWarehouse'
                  rules={{ required: 'This is required' }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      id='lorem'
                      value={fieldValue}
                      options={/*availableOriginMasterWarehouseOptions ||*/ []}
                      getOptionLabel={(options: IListMasterWarehouse) => options.masterWarehouseName || ''}
                      isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                      onChange={(_, value) => onChange(value)}
                      fullWidth
                      disabled
                      renderOption={(props, option) => {
                        return (
                          <li {...props} key={option.masterWarehouseId}>
                            {option.masterWarehouseName}
                          </li>
                        )
                      }}
                      renderInput={params => (
                        <TextField {...params} className='form-control' placeholder='Select Origin' label='Origin' />
                      )}
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Typography variant='h6' mb={3}>
              Order Details
            </Typography>
            <TableContainer component={Paper}>
              <Table aria-label='collapsible table'>
                <TableHead>
                  <TableRow>
                    <StyledTableCell>No</StyledTableCell>
                    <StyledTableCell>Item Code</StyledTableCell>
                    <StyledTableCell>Item Name</StyledTableCell>
                    <StyledTableCell>Request Qty</StyledTableCell>
                    <StyledTableCell>Request UOM</StyledTableCell>
                    <StyledTableCell>Qty Base UOM</StyledTableCell>
                    <StyledTableCell>Base UOM</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fields.length > 0 ? (
                    fields.map((field, index) => (
                      <TableRow
                        sx={{ '& > *': { borderBottom: 'unset', color: field.isWithdraw ? 'red' : undefined } }}
                        key={field.id}
                      >
                        <TableCell align='center'>{index + 1}</TableCell>
                        <TableCell style={{ width: 250 }}>
                          {productList?.[index]?.product?.productCode || '-'}
                        </TableCell>
                        <TableCell style={{ width: 250 }}>
                          {productList?.[index]?.product?.productName || '-'}
                        </TableCell>
                        <TableCell style={{ width: 250 }}>
                          {productList?.[index]?.qty == null ? '-' : format(productList[index].qty as number)}
                        </TableCell>
                        <TableCell style={{ width: 250 }}>
                          {productList?.[index]?.uom?.unitOfMeasureName || '-'}
                        </TableCell>
                        <TableCell style={{ width: 250 }}>
                          {productList?.[index]?.qtyBaseUnitOfMeasure == null
                            ? '-'
                            : format(productList[index].qtyBaseUnitOfMeasure as number)}
                        </TableCell>
                        <TableCell style={{ width: 250 }}>{productList?.[index]?.product?.baseUOM || '-'}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                      <TableCell colSpan={7} align='center'>
                        <Typography fontStyle='italic'>No Data Available Here</Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 4 }}>
              <Grid item>
                <Button
                  size='large'
                  variant='outlined'
                  color='error'
                  disabled={!isNewStatus && !isWithdrawStatus}
                  onClick={onToggleModalInformation}
                >
                  Cancel
                </Button>
              </Grid>
              <Grid item>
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
              </Grid>
            </Grid>
          </form>
        </CardContent>
        <ModalInformation
          isLoading={isLoadingCancel}
          toggle={onToggleModalInformation}
          openModal={isOpenModalInformation}
          onClickOk={onCancelTransaction}
        />
      </Card>
    </Stack>
  )
}

export default DetailTransferRequest
