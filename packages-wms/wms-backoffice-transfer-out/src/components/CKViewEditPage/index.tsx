/* React Imports */
import React, { useCallback, useEffect, useState, useRef } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Box,
  Button,
  Grid,
  Typography,
  TextField,
  Divider,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  styled,
  Paper,
  tableCellClasses,
  Chip
} from '@mui/material'

/* Icon Imports */
import { PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useReactToPrint } from 'react-to-print'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useForm, useFieldArray, FormProvider } from 'react-hook-form'
import { formatSentence } from 'src/utils'
import { ModalReturn, PrintDo, KoliToPrint, ModalWarning, ModalSubmit } from 'src/components'
import {
  useGetDetailTransferOut,
  useGetProductListOrderDetails,
  useSavePackaging,
  useReturnProduct,
  useShipTransferOut,
  useGetDeliveryOrderPrint,
  useGetPrintKoli,
  useGetCheckPicklistActive
} from 'src/hooks'

/* Type Imports */
import type { IFormEdit, IProductList, IParamsReturnProduct, IListSite, TStateModal } from 'src/types'

type IProps = {
  transferOutId: string
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const CKViewEditPage: React.FC<IProps> = props => {
  const { transferOutId } = props

  /* Refs */
  const componentRef = useRef(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)
  const koliComponentRef = useRef(null)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const dataAuth: any = useAppSelector(state => state.auth)
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isModalReturn, setModalReturn] = useState<boolean>(false)
  const [selectedProduct, setSelectedProduct] = useState<IProductList>({
    expiredDate: '',
    masterProductId: -99,
    productCode: '',
    productId: -99,
    productInventoryId: '',
    productName: '',
    qtyPacking: 0,
    qtyPicked: 0,
    qtyReturn: 0,
    qtyRequest: 0,
    transferPickListInventoryId: '',
    unitOfMeasure: '',
    transferOutInventoryId: '',
    inventories: []
  })
  const [isOpenModalWarning, setIsModalWarning] = useState<boolean>(false)
  const [modalState, setModalState] = useState<TStateModal>({
    openModal: false,
    title: '',
    labelMain: '',
    onClickMain() {}
  })

  /* Queries */
  const dataDetailTransferOut = useGetDetailTransferOut({ transferOutId })
  const productListData = useGetProductListOrderDetails({ transferOutId })
  const { mutate: mutationSavePackage, isLoading: isLoadingSavePackage } = useSavePackaging({ transferOutId })
  const dataQrDeliveryOrder = useGetDeliveryOrderPrint({
    deliveryOrderId: dataDetailTransferOut.data?.data.data.deliveryOrderId || ''
  })
  const dataQrKoli = useGetPrintKoli({ transferOutId })
  const dataCheckPicklist = useGetCheckPicklistActive({ transferOutId })

  const { isSuccess: isSuccessFetchCheckPicklist } = dataCheckPicklist

  /* Variables */
  const userName = dataAuth?.userData?.name

  /* Mutations */
  const mutationReturn = useReturnProduct()
  const mutationShip = useShipTransferOut()
  const {
    data: detailTransferOut,
    isSuccess: isGetDetailTransferOutSuccess,
    refetch: refetchDetail
  } = dataDetailTransferOut
  const { data: dataProductList, isSuccess: isSuccessProductList, refetch: refetchProductlist } = productListData

  /* Stores */
  const useFormMethods = useForm<IFormEdit>({
    mode: 'all',
    reValidateMode: 'onChange',
    defaultValues: {
      productList: [
        {
          masterProductId: 0,
          productId: 0,
          productName: '',
          productCode: '',
          qtyRequest: 0,
          qtyPicked: 0,
          qtyPacking: 0,
          expiredDate: '',
          unitOfMeasure: '',
          productInventoryId: '',
          isReplaced: false,
          qtyReturn: 0,
          transferPickListInventoryId: '',
          qty: 0
        }
      ]
    }
  })

  const {
    watch,
    setValue,
    control,
    handleSubmit,
    register,
    getValues,
    formState: { errors }
  } = useFormMethods

  const { fields } = useFieldArray({ control, name: 'productList' })

  /* Effects */
  useEffect(() => {
    if (isGetDetailTransferOutSuccess) {
      const res = detailTransferOut?.data?.data
      setValue('originMasterWarehouse', res.originMasterWarehouse)
      setValue('destinationMasterWarehouse', res.destinationMasterWarehouse)
      setValue('transferOutStatus', res.transferOutStatus)
      setValue('deliveryDate', res.deliveryDate)
      setValue('transferRequestCode', res.transferRequestCode)
      setValue('pickListDate', res.pickListDate)
      setValue('notes', res.notes)
      setValue('actualDate', res.actualDate)
      setValue('transferOutCode', res.transferOutCode)
      setValue('qtyPackage', res.qtyPackage)
    }
    if (isSuccessProductList) {
      const res = dataProductList?.data.data
      setValue('productList', res)
    }
  }, [dataProductList, detailTransferOut, isGetDetailTransferOutSuccess, isSuccessProductList, setValue])

  /* Functions */
  const onResetModalState = () => {
    setModalState({
      openModal: false,
      title: '',
      labelMain: '',
      onClickMain() {}
    })
  }

  const handleKoliPrint = useReactToPrint({
    pageStyle: '@page { size: 9cm 5cm }',
    content: () => koliComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  const toggleModalWarning = useCallback(() => {
    setIsModalWarning(prev => !prev)
  }, [])

  const toggleModalReturn = useCallback(() => {
    setModalReturn(!isModalReturn)
    refetchDetail()
    refetchProductlist()
  }, [isModalReturn, refetchDetail, refetchProductlist])

  const onSubmitSave = useCallback(
    (val: IFormEdit) => {
      const payload = {
        qtyPackage: Number(val.qtyPackage)
      }
      if (isSuccessFetchCheckPicklist && dataCheckPicklist?.data?.data.data.userPicklistActive.length > 0) {
        toggleModalWarning()
        return
      }
      try {
        mutationSavePackage(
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
      } catch (error) {}
    },
    [
      dataCheckPicklist?.data?.data.data.userPicklistActive.length,
      dispatch,
      isSuccessFetchCheckPicklist,
      mutationSavePackage,
      refetchDetail,
      toggleModalWarning
    ]
  )

  const onClickSavePackage = useCallback(() => {
    setModalState({
      ...modalState,
      title: `Are You Sure Want to Save the Data with ${watch('qtyPackage')} total package?`,
      labelMain: 'Save Package',
      onClickMain() {
        onSubmitSave(getValues())
      },
      openModal: true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalState, onSubmitSave])

  const onSubmitReturn = useCallback(
    (data: IParamsReturnProduct) => {
      mutationReturn.mutate(
        { ...data },
        {
          onSuccess(data) {
            if (data) {
              refetchProductlist()
              refetchDetail()
              toggleModalReturn()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Sucess Return Product'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    },
    [dispatch, mutationReturn, refetchDetail, refetchProductlist, toggleModalReturn]
  )

  const onShipTransferOut = useCallback(
    (transferOutId: string) => {
      mutationShip.mutate(
        {
          id: transferOutId,
          sites: selectedSite?.sitesCode
        },
        {
          onSuccess: data => {
            onResetModalState()
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Ship Transfer Out'
                })
              )
              refetchDetail()
            }
          }
        }
      )
    },
    [dispatch, mutationShip, selectedSite, refetchDetail]
  )

  const onClickShipped = useCallback(() => {
    setModalState({
      ...modalState,
      title: 'Are You Sure Want to Shipped This Data',
      labelMain: 'Shipped',
      onClickMain() {
        onShipTransferOut(detailTransferOut?.data.data.transferOutId || '')
      },
      openModal: true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalState, onShipTransferOut])

  if (!isGetDetailTransferOutSuccess || !isSuccessProductList) return null

  return (
    <Card>
      <CardHeader title='Transfer Out' />
      <CardContent>
        <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>TR Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{watch('transferRequestCode') || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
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
                <Typography color='#4C4E64AD'>TO Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{watch('transferOutCode') || '-'}</Typography>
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
                <Typography color='#4C4E64AD'>Destination</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{watch('destinationMasterWarehouse.masterWarehouseName') || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Actual</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{watch('actualDate') ? dayjs(watch('actualDate')).format('DD MMM YYYY') : '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Status</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              {watch('transferOutStatus') ? (
                <Chip size='small' label={formatSentence(watch('transferOutStatus'))} color='primary' />
              ) : (
                <Typography>-</Typography>
              )}
            </Box>
          </Grid>
        </Grid>
        <form>
          <Grid item xs={12}>
            <Typography variant='h6' mb={3}>
              Order Details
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
                                  el.productId === -99 ||
                                  detailTransferOut?.data.data.transferOutStatus !== 'READY_TO_PACK' ||
                                  detailTransferOut?.data.data.qtyPackage !== null
                                    ? '#4c4e6461'
                                    : '#666cff'
                              }}
                              disabled={
                                el.productId === -99 ||
                                detailTransferOut?.data.data.transferOutStatus !== 'READY_TO_PACK' ||
                                detailTransferOut?.data.data.qtyPackage !== null
                              }
                              onClick={() => {
                                setModalReturn(true)
                                setSelectedProduct(el)
                                setValue('qtyReturn', null)
                                setValue('reason', null)
                              }}
                            >
                              RETURN
                            </Button>
                          </>
                        </TableCell>
                        <TableCell>{el.productCode}</TableCell>
                        <TableCell>{el.productName}</TableCell>
                        <TableCell>{el.expiredDate ? dayjs(el.expiredDate).format('DD MMM YYYY') : '-'}</TableCell>
                        <TableCell>{el.qtyPicked}</TableCell>
                        <TableCell>{el.unitOfMeasure}</TableCell>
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
          </Grid>
          <Box display='flex' columnGap={4} my={5}>
            <Grid item sm={6}>
              <TextField
                size='small'
                className='form-control'
                {...register('qtyPackage', { required: 'Total Package Is Required' })}
                label='Total Package'
                fullWidth
                error={Boolean(errors.qtyPackage)}
                helperText={errors.qtyPackage?.message}
                disabled={
                  detailTransferOut?.data.data.transferOutStatus !== 'READY_TO_PACK' ||
                  detailTransferOut?.data.data.qtyPackage !== null ||
                  fields.length === 0
                }
                id='outlined-search'
                onKeyPress={event => {
                  if (!/^[0-9|\.]+$/.test(event.key)) {
                    event.preventDefault()
                  }
                }}
              />
            </Grid>
            <Grid item>
              <LoadingButton
                variant='contained'
                type='submit'
                disabled={
                  detailTransferOut?.data.data.transferOutStatus !== 'READY_TO_PACK' ||
                  detailTransferOut?.data.data.qtyPackage !== null ||
                  fields.length === 0
                }
                onClick={handleSubmit(onClickSavePackage)}
                loading={isLoadingSavePackage}
              >
                Save
              </LoadingButton>
            </Grid>
            <Divider orientation='vertical' variant='middle' flexItem />
            <Grid item>
              <Button
                variant='outlined'
                color='primary'
                onClick={handleKoliPrint}
                disabled={detailTransferOut?.data.data.qtyPackage === null}
                startIcon={<PrintOutlined />}
              >
                Print Koli
              </Button>
            </Grid>
          </Box>
          <Grid item xs={12}>
            <Divider />
          </Grid>
        </form>
        <Box display='flex' justifyContent='flex-end' columnGap={4}>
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
          <Button
            variant='contained'
            disabled={
              detailTransferOut?.data.data.qtyPackage === null ||
              detailTransferOut?.data.data.transferOutStatus === 'SHIPPED' ||
              detailTransferOut?.data.data.deliveryOrderId !== null
            }
            onClick={onClickShipped}
          >
            Shipped
          </Button>
          <Divider orientation='vertical' variant='middle' flexItem />
          <Button
            ref={printButtonRef}
            onClick={handlePrint}
            variant='outlined'
            disabled={
              detailTransferOut?.data.data.transferOutStatus !== 'SHIPPED' ||
              detailTransferOut?.data.data.deliveryOrderId === null
            }
            startIcon={<PrintOutlined />}
          >
            Print DO
          </Button>
        </Box>
      </CardContent>
      <PrintDo
        destination={detailTransferOut?.data?.data.destinationMasterWarehouse.masterWarehouseName || '-'}
        origin={detailTransferOut?.data?.data.originMasterWarehouse.masterWarehouseName || '-'}
        status={detailTransferOut?.data?.data.transferOutStatus || '-'}
        toNumberCode={detailTransferOut?.data?.data.transferOutCode || '-'}
        deliveryDate={detailTransferOut?.data?.data.deliveryDate || '-'}
        trNumberCode={detailTransferOut?.data?.data.transferRequestCode || '-'}
        username={userName}
        totalPackage={detailTransferOut?.data?.data.qtyPackage || null}
        actualDate={detailTransferOut?.data?.data.actualDate || '-'}
        recipeDetailFormValue={watch('productList')}
        qrCodeBase={dataQrDeliveryOrder.data?.data.qrCode || ''}
        ref={componentRef}
      />
      <KoliToPrint
        ref={koliComponentRef}
        data={detailTransferOut.data.data}
        qrCode={dataQrKoli.data?.data.qrCode || ''}
        printBy={userName || '-'}
      />
      <FormProvider {...useFormMethods}>
        <ModalReturn
          openModal={isModalReturn}
          toggle={toggleModalReturn}
          productSelected={selectedProduct}
          onSubmit={(data: any) => onSubmitReturn(data)}
        />
      </FormProvider>
      <ModalWarning
        onClose={toggleModalWarning}
        open={isOpenModalWarning}
        accountList={dataCheckPicklist?.data?.data.data.userPicklistActive || []}
      />
      <ModalSubmit
        labelMain={modalState.labelMain}
        open={modalState.openModal}
        onYes={modalState.onClickMain}
        title={modalState.title}
        onClose={onResetModalState}
      />
    </Card>
  )
}

export default CKViewEditPage
