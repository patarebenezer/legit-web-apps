/* React Imports */
import React, { FC, useState, useEffect, useCallback, useRef } from 'react'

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
  Button,
  Chip,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  styled,
  Paper,
  tableCellClasses,
  TextField,
  Divider
} from '@mui/material'
import { PrintOutlined } from '@mui/icons-material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import { useForm, useFieldArray, FormProvider, Controller } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useReactToPrint } from 'react-to-print'

/* Custom Package Imports */
import {
  useGetDetailSalesOrderOut,
  usePostReturnProduct,
  useGetShippedPopUp,
  usePostShipped,
  usePostSavePackaging,
  useGetSalesOrderPrint
} from 'src/hooks'
import { ModalReturn, ModalNotif, ComponentToPrint, KoliToPrint, ModalSubmit } from 'src/components'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { formatSentence } from 'src/utils'

/* Types Imports */
import { IProductListDetail, IParamsReturnProduct, TlistInventoriesBasket, TStateModal } from 'src/types'

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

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
    Process Sales Order Out
  </Typography>
]

interface IProps {
  salesOrderOutId: string
}

type IFormEdit = {
  productList: IProductListDetail[]
  productListNotif: IProductListDetail[]
  qtyReturn: number | null
  reason: string
  qtyPackage: number | null
  basketDropdown: TlistInventoriesBasket | null
}

const EditSalesOrderOut: FC<IProps> = props => {
  // Hooks
  const { salesOrderOutId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const dataAuth: any = useAppSelector(state => state.auth)

  // Refs
  const componentRef = useRef(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)
  const paletComponentRef = useRef(null)

  // State
  const [isModalReturn, setModalReturn] = useState<boolean>(false)
  const [isModalNotif, setModalNotif] = useState<boolean>(false)
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)
  const [isSubmitReturn, setIsSubmitReturn] = useState<boolean>(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<IProductListDetail>({
    expiredDate: '',
    productCode: '',
    productId: 0,
    productName: '',
    qty: 0,
    salesOrderOutInventoryId: '',
    uOM: '',
    inventories: []
  })

  const [modalState, setModalState] = useState<TStateModal>({
    openModal: false,
    title: '',
    labelMain: '',
    onClickMain() {}
  })

  // Var
  const userName = dataAuth?.userData?.name

  // Queries
  const dataDetailSalesOrderOut = useGetDetailSalesOrderOut({ salesOrderOutId })
  const { data: detailSalesOutData, isSuccess: isSuccessGetDetail, refetch: refetchDetail } = dataDetailSalesOrderOut
  const dataPrint = useGetSalesOrderPrint({ salesOrderOutId })
  const { data: salesOrderPrintData } = dataPrint

  // Mutation
  const { mutate: mutationReturn, isLoading: isLoadingReturn } = usePostReturnProduct()
  const { mutateAsync: mutationNotif, isLoading: loadingNotif } = useGetShippedPopUp({ salesOrderOutId })
  const { mutateAsync: mutationShip, isLoading: loadingShipped } = usePostShipped({ salesOrderOutId })
  const { mutateAsync: mutationSavePackage, isLoading: loadingSavePackage } = usePostSavePackaging({ salesOrderOutId })

  // UseForm
  const useFormMethods = useForm<IFormEdit>({
    mode: 'all',
    reValidateMode: 'onChange',
    defaultValues: {
      productList: [
        {
          expiredDate: '',
          productCode: '',
          productId: 0,
          productName: '',
          qty: 0,
          salesOrderOutInventoryId: '',
          uOM: '',
          inventories: []
        }
      ]
    }
  })

  const {
    setValue,
    control,
    handleSubmit,
    watch,
    formState: { errors },
    getValues
  } = useFormMethods

  const { fields } = useFieldArray({ control, name: 'productList' })

  // Side Effect
  useEffect(() => {
    if (isSuccessGetDetail) {
      setValue('productList', detailSalesOutData.data.salesOrderProductList)
      setValue('qtyPackage', detailSalesOutData.data.totalPackage || null)
    }
  }, [detailSalesOutData, isSuccessGetDetail, setValue])

  // Functions
  const onResetModalState = () => {
    setModalState({
      openModal: false,
      title: '',
      labelMain: '',
      onClickMain() {}
    })
  }

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  const handlePaletPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => paletComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  const toggleModalReturn = useCallback(() => {
    setModalReturn(!isModalReturn)
    refetchDetail()
  }, [isModalReturn, refetchDetail])

  const toggleModalNotif = useCallback(() => {
    setModalNotif(!isModalNotif)
    refetchDetail()
  }, [isModalNotif, refetchDetail])

  const onSubmitSavePackaging = async (data: IFormEdit) => {
    const checkProduct = (await mutationNotif()).data.data

    if (checkProduct.length > 0) {
      setValue('productListNotif', checkProduct)
      onResetModalState()
      setModalNotif(true)
      return
    }
    const payload = {
      totalPackage: Number(data.qtyPackage)
    }
    await mutationSavePackage(
      { ...payload },
      {
        onSuccess(data) {
          onResetModalState()
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Save Packaging'
              })
            )
            refetchDetail()
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  const onClickSavePackage = useCallback(() => {
    setModalState({
      ...modalState,
      title: `Are You Sure Want to Save the Data with ${watch('qtyPackage')} total package?`,
      labelMain: 'Save Package',
      onClickMain() {
        onSubmitSavePackaging(getValues())
      },
      openModal: true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalState, onSubmitSavePackaging])

  const onSubmitReturn = (data: IParamsReturnProduct) => {
    mutationReturn(
      { ...data },
      {
        onSuccess(data) {
          if (data) {
            setIsSubmitReturn(true)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Return Product'
              })
            )
            toggleModalReturn()
            refetchDetail()
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  const onShipped = async () => {
    await mutationShip(undefined, {
      onSuccess: data => {
        onResetModalState()
        if (data) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Ship Sales Order Out'
            })
          )
          refetchDetail()
          setIsSubmitted(true)
        }
      }
    })
  }

  const onClickShipped = useCallback(() => {
    setModalState({
      ...modalState,
      title: 'Are You Sure Want to mark the sales order as Shipped?',
      labelMain: 'Shipped',
      onClickMain() {
        onShipped()
      },
      openModal: true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalState, onSubmitSavePackaging])

  const onSaveModal = async () => {
    const payload = {
      totalPackage: Number(watch('qtyPackage'))
    }
    await mutationSavePackage(
      { ...payload },
      {
        onSuccess(data) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Save Packaging'
              })
            )
            refetchDetail()
            toggleModalNotif()
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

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
        <CardHeader title='Process Sales Order Out' />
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
          <Grid item>
            <TableContainer component={Paper} sx={{ mb: 4 }}>
              <Table aria-label='collapsible table'>
                <TableHead>
                  <TableRow>
                    <StyledTableCell>No</StyledTableCell>
                    <StyledTableCell>Action</StyledTableCell>
                    <StyledTableCell>Item Code</StyledTableCell>
                    <StyledTableCell>Item Name</StyledTableCell>
                    <StyledTableCell>Expired Date</StyledTableCell>
                    <StyledTableCell>PICK&PACK</StyledTableCell>
                    <StyledTableCell>UOM</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fields.map((el, index) => (
                    <TableRow>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>
                        <>
                          <Button
                            variant='outlined'
                            color='primary'
                            style={{
                              color:
                                el.productId === -99 || detailSalesOutData?.data.totalPackage !== null || el.qty === 0
                                  ? '#4c4e6461'
                                  : '#666cff'
                            }}
                            disabled={
                              el.productId === -99 || detailSalesOutData?.data.totalPackage !== null || el.qty === 0
                            }
                            onClick={() => {
                              setModalReturn(true)
                              setSelectedProduct(el)
                              setValue('qtyReturn', null)
                              setValue('reason', '')
                            }}
                          >
                            RETURN
                          </Button>
                        </>
                      </TableCell>
                      <TableCell>{el.productCode}</TableCell>
                      <TableCell>{el.productName}</TableCell>
                      <TableCell>{el.expiredDate ? dayjs(el.expiredDate).format('DD MMM YYYY') : '-'}</TableCell>
                      <TableCell>{el.qty}</TableCell>
                      <TableCell>{el.uOM}</TableCell>
                    </TableRow>
                  ))}
                  {fields.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={9} align='center' sx={{ fontStyle: 'italic' }}>
                        <Typography>No Data Available Here</Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
          <form>
            <Box display='flex' columnGap={4} my={5}>
              <Grid item sm={6}>
                <Controller
                  control={control}
                  name={'qtyPackage'}
                  rules={{
                    required: true,
                    validate: {
                      min: value => Number(value) > 0
                    }
                  }}
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      type='text'
                      size='small'
                      label='Total Package'
                      onChange={e => {
                        let value = e.target.value
                        onChange(value)
                        if (value) value = value.replace(/^0*(?=[0-9])/g, '')
                      }}
                      disabled={detailSalesOutData?.data.totalPackage !== null || fields.length === 0}
                      error={Boolean(get(errors, `qtyPackage`))}
                      helperText={
                        errors?.qtyPackage
                          ? errors?.qtyPackage?.type === 'min'
                            ? 'Value must be greater than zero.'
                            : 'This field is required.'
                          : null
                      }
                      inputProps={{ min: 0 }}
                      InputLabelProps={{ shrink: true }}
                    />
                  )}
                />
              </Grid>
              <Grid item>
                <LoadingButton
                  loading={loadingSavePackage || loadingNotif}
                  variant='contained'
                  type='submit'
                  disabled={detailSalesOutData?.data.totalPackage !== null || fields.length === 0}
                  onClick={handleSubmit(onClickSavePackage)}
                >
                  Save
                </LoadingButton>
              </Grid>
              <Divider orientation='vertical' variant='middle' flexItem />
              <Grid item>
                <Button
                  variant='outlined'
                  onClick={handlePaletPrint}
                  disabled={detailSalesOutData?.data.totalPackage == null}
                  startIcon={<PrintOutlined />}
                >
                  Print Koli
                </Button>
              </Grid>
            </Box>
          </form>
          <Grid display='flex' justifyContent='flex-end' gap={3}>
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
            <Grid item>
              <LoadingButton
                variant='contained'
                disabled={
                  !detailSalesOutData?.data.totalPackage || detailSalesOutData?.data.salesOrderOutStatus === 'SHIPPED'
                }
                onClick={onClickShipped}
                loading={loadingShipped}
              >
                Shipped
              </LoadingButton>
            </Grid>
            <Divider orientation='vertical' variant='middle' flexItem />

            <Grid item>
              <Button
                ref={printButtonRef}
                onClick={handlePrint}
                variant='outlined'
                disabled={detailSalesOutData?.data.salesOrderOutStatus !== 'SHIPPED'}
                startIcon={<PrintOutlined />}
              >
                Print DO
              </Button>
            </Grid>
          </Grid>
        </CardContent>
        <ComponentToPrint
          custCode={detailSalesOutData?.data.customerCode || '-'}
          custName={detailSalesOutData?.data.customerName || '-'}
          poNumberCode={detailSalesOutData?.data.purchaseOrderNumber || '-'}
          salesOrderDate={detailSalesOutData?.data.salesDate || '-'}
          soNumberCode={detailSalesOutData?.data.salesOrderNumber || '-'}
          username={userName}
          shippingTrackingNumber={detailSalesOutData?.data.shippingTrackingNumber || ''}
          warehouse={detailSalesOutData?.data.masterWarehouseName || '-'}
          totalPackage={detailSalesOutData?.data.totalPackage || null}
          recipeDetailFormValue={watch('productList')}
          isPrintable={isSubmitted}
          salesOrderQRCode={salesOrderPrintData?.data.qrcode || ''}
          ref={componentRef}
        />
        <KoliToPrint ref={paletComponentRef} data={salesOrderPrintData?.data} printBy={userName || '-'} />
        <FormProvider {...useFormMethods}>
          <ModalReturn
            isLoading={isLoadingReturn}
            isDoneSubmit={isSubmitReturn}
            openModal={isModalReturn}
            toggle={toggleModalReturn}
            productSelected={selectedProduct}
            onSubmit={(data: any) => onSubmitReturn(data)}
          />
          <ModalNotif
            openModal={isModalNotif}
            onClickOk={onSaveModal}
            toggle={toggleModalNotif}
            isLoading={loadingSavePackage}
          />
          <ModalSubmit
            labelMain={modalState.labelMain}
            open={modalState.openModal}
            onYes={modalState.onClickMain}
            title={modalState.title}
            onClose={onResetModalState}
          />
        </FormProvider>
      </Card>
    </Stack>
  )
}

export default EditSalesOrderOut
