/* React Imports */
import React, { FC, useEffect, useState, useCallback, useRef } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Typography,
  Breadcrumbs,
  Stack,
  CardContent,
  Grid,
  Autocomplete,
  TextField,
  CardActions
} from '@mui/material'
import { NavigateNext, PrintOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Controller, useForm, FormProvider } from 'react-hook-form'
import { debounce, get } from 'lodash'
import { useReactToPrint } from 'react-to-print'

/* Custom Imports */
import * as Utils from '@backoffice/utils'
import columnsItemDetail from './columnsItemDetail'
import { uploadAll } from 'src/utils'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { ModalReturn, ModalInformation, ComponentGrSlipPrint, DataInformation } from 'src/components'
import {
  useGetPoNumber,
  useGetGrNumber,
  useGetMutationProductlist,
  useImageUploader,
  usePostSubmitBulk,
  useGetListReason,
  useGetGrSlip,
  useMutationDetailInfo,
  useGetMutationExpDate
} from 'src/hooks'

/** Types Import */
import {
  IForm,
  IListPoNumberDropdown,
  IListGrNumberDropdown,
  ITypeProductList,
  IListSite,
  TListExpDate
} from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/good-return'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Stock In
    </Typography>
  </Link>,
  <Link passHref href='/wms/good-return'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Goods Receive Return
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add New Goods Receive Return
  </Typography>
]

type IPropsAdd = {
  dynamicRoute: string
}

const AddGrReturn: FC<IPropsAdd> = props => {
  /** Params */
  const { dynamicRoute } = props

  /** Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const componentRef = useRef(null)
  const printGrSlip = useRef<HTMLButtonElement>(null)

  /** States */
  const [searchPoNumber, setSearchPoNumber] = useState<string>('')
  const [isOpenModalReturn, setIsModalReturn] = useState<boolean>(false)
  const [isOpenModalConfirmation, setIsModalConfirmation] = useState<boolean>(false)
  const [selectedProduct, setSelectedProduct] = useState<ITypeProductList | null>(null)
  const [indexSelected, setIndexSelected] = useState<number>(0)
  const [grNumberPrev, setGrNumberPrev] = useState<IListGrNumberDropdown | null>(null)
  const [poNumberPrev, setPoNumberPrev] = useState<IListPoNumberDropdown | null>(null)
  const [listExpDate, setListExpDate] = useState<TListExpDate[]>([])

  /** Stores */
  const useFormMethods = useForm<IForm>({
    defaultValues: {
      grNumber: null,
      poNumber: null,
      productList: [
        { goodsReceivePurchaseOrderProductId: '', returnList: [{ reason: null, qty: null, isDoneSubmit: false }] }
      ]
    },
    reValidateMode: 'onChange',
    mode: 'all'
  })

  const {
    control,
    formState: { errors },
    watch,
    getValues,
    setValue,
    setError,
    clearErrors
  } = useFormMethods

  const [purchaseOrder, grNumber] = watch(['poNumber', 'grNumber'])

  /** Queries */
  const { data: dataPoNumber } = useGetPoNumber({
    purchaseOrderNumber: searchPoNumber,
    sites: selectedSite?.sitesCode
  })
  const { data: dataGrNumber } = useGetGrNumber({
    purchaseOrderId: purchaseOrder?.purchaseOrderId as string,
    sites: selectedSite?.sitesCode
  })
  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList
  const dataPrintGrSlip = useGetGrSlip({ goodsReceivePurchaseOrderId: grNumber?.goodsReceivePurchaseOrderId || '' })
  const { data: printResGrSlip } = dataPrintGrSlip

  /** Mutations */
  const {
    data: processResponse,
    mutateAsync: mutationProcess,
    isLoading: isProcessing,
    isSuccess: isSuccessProcess
  } = useGetMutationProductlist()
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: mutationSubmitBulk, isLoading: isSubmitBulk } = usePostSubmitBulk()
  const { data: dataDetailInformation, mutateAsync: mutationDetail } = useMutationDetailInfo()
  const { mutateAsync: mutationExpDate } = useGetMutationExpDate()

  /** Side Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (isSuccessProcess) {
      const format = {
        productList: processResponse?.data.data.map(el => ({
          goodsReceivePurchaseOrderProductId: el?.goodsReceivePurchaseOrderProductId || '',
          isUpdated: false,
          returnList: [
            {
              reason: null,
              qty: null,
              isDoneSubmit: false,
              expDate: null,
              documents: []
            }
          ]
        }))
      }
      setValue('productList', format.productList)
    }
  }, [isSuccessProcess, processResponse?.data.data, setValue])

  /** Variables */
  const isWarehouseAccount = dataDetailInformation?.data?.data.persona === 'WAREHOUSE'

  /** Functions */
  const toggleModalReturn = useCallback(() => {
    setIsModalReturn(prev => !prev)
    clearErrors()
  }, [clearErrors])

  const toggleModalConfirmation = useCallback(() => {
    setIsModalConfirmation(prev => !prev)
  }, [])

  const handlePoNumberSearch = debounce((value: string) => {
    setSearchPoNumber(value)
  }, 1000)

  const onClickProcess = useCallback(() => {
    if (poNumberPrev !== null || grNumberPrev !== null) {
      if (poNumberPrev !== purchaseOrder || grNumberPrev !== grNumber) {
        return toggleModalConfirmation()
      }
    }
    if (poNumberPrev === purchaseOrder || grNumberPrev === grNumber) {
      return
    }
    const payload = {
      goodsReceiveId: getValues().grNumber?.goodsReceivePurchaseOrderId as string
    }
    mutationProcess(
      { ...payload },
      {
        onSuccess(data) {
          clearErrors()
          if (data) {
            setPoNumberPrev(purchaseOrder)
            setGrNumberPrev(grNumber)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Process Goods Receive'
              })
            )
          }
        }
      }
    )
    mutationDetail(
      { gRPOReturnId: getValues().grNumber?.goodsReceivePurchaseOrderId as string },
      {
        onSuccess(data) {
          if (data) {
          }
        }
      }
    )
  }, [
    clearErrors,
    dispatch,
    getValues,
    grNumber,
    grNumberPrev,
    mutationDetail,
    mutationProcess,
    poNumberPrev,
    purchaseOrder,
    toggleModalConfirmation
  ])

  const onClickModalOke = useCallback(() => {
    const payload = {
      goodsReceiveId: getValues().grNumber?.goodsReceivePurchaseOrderId as string
    }
    mutationProcess(
      { ...payload },
      {
        onSuccess(data) {
          clearErrors()
          if (data) {
            setPoNumberPrev(purchaseOrder)
            setGrNumberPrev(grNumber)
            toggleModalConfirmation()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Process Goods Receive'
              })
            )
          }
        }
      }
    )
    mutationDetail(
      { gRPOReturnId: getValues().grNumber?.goodsReceivePurchaseOrderId as string },
      {
        onSuccess(data) {
          if (data) {
          }
        }
      }
    )
  }, [
    clearErrors,
    dispatch,
    getValues,
    grNumber,
    mutationDetail,
    mutationProcess,
    purchaseOrder,
    toggleModalConfirmation
  ])

  const onActionClicks = useCallback(
    (row: ITypeProductList, index: number) => {
      const payload = {
        purchaseOrderProductId: row.purchaseOrderProductId,
        goodsReceivePurchaseOrderId: row.goodsReceivePurchaseOrderId,
        bucketCode: row.bucketCode
      }
      mutationExpDate(
        { ...payload },
        {
          onSuccess(data) {
            if (data) {
              setListExpDate(data.data.data)
              setIndexSelected(index)
              setSelectedProduct(row)
              setValue(
                `productList.${index}.returnList.${0}.expDate`,
                row.isHasExpiredDate && dataDetailInformation?.data?.data.isMaintainExpiredDate
                  ? null
                  : {
                      expiredDate: row.expiredDate,
                      goodsReceivePurchaseOrderProductId: row.goodsReceivePurchaseOrderProductId,
                      qtyAvailable: 0
                    }
              )
              toggleModalReturn()
            }
          }
        }
      )
    },
    [dataDetailInformation?.data?.data.isMaintainExpiredDate, mutationExpDate, setValue, toggleModalReturn]
  )

  const onSubmitData = useCallback(
    (data: IForm) => {
      const qtyMax = selectedProduct?.actualQtyReceived || 0
      const totalReturn = data.productList[indexSelected].returnList.reduce(
        (total, returnData) => total + (returnData.qty as number),
        0
      )

      if (totalReturn > qtyMax) {
        data.productList[indexSelected].returnList.map((el, id) => {
          setError(`productList.${indexSelected}.returnList.${id}.qty`, {
            type: 'max',
            message: `Total return value shouldn't be more than ${qtyMax}`
          })
        })
        return
      }

      setValue(`productList.${indexSelected}.isUpdated`, true)
      toggleModalReturn()
    },
    [indexSelected, selectedProduct?.actualQtyReceived, setError, setValue, toggleModalReturn]
  )

  const onSubmitBulk = useCallback(async () => {
    const result = await Promise.all(
      getValues()
        ?.productList.filter(flt => flt.isUpdated)
        .map(async el => {
          const categories = await Promise.all(
            el.returnList.map(async child => {
              const responses = await uploadAll({ documents: child.documents, uploadFunc: uploadImage })
              if (!responses) return Promise.reject('Error Uploading Files')
              return {
                goodsReceivePurchaseOrderProductId: child.expDate?.goodsReceivePurchaseOrderProductId,
                qty: child?.qty as number,
                returnCategory: child?.reason?.name as string,
                documents: responses
              }
            })
          )
          return categories
        })
    )
    const payload = {
      goodsReceivePurchaseOrderId: getValues()?.grNumber?.goodsReceivePurchaseOrderId as string,
      productReturns: ([] as any).concat(...result)
    }

    mutationSubmitBulk(
      { ...payload },
      {
        onSuccess(data) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Return Data'
              })
            )
            router.push('/wms/good-return')
          }
        }
      }
    )
  }, [dispatch, getValues, mutationSubmitBulk, router, uploadImage])

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Good Receive Return'
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        />
        <FormProvider {...useFormMethods}>
          <CardContent>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
              <Grid item xs={12} md={5}>
                <Controller
                  control={control}
                  name='poNumber'
                  rules={{ required: { message: 'This Field is required', value: true } }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={dataPoNumber?.data?.data ?? []}
                      fullWidth
                      getOptionLabel={(option: IListPoNumberDropdown) => option.purchaseOrderNumber || ''}
                      isOptionEqualToValue={(option, value) => option.purchaseOrderId === value.purchaseOrderId}
                      onChange={(_, value) => {
                        onChange(value)
                        setValue('grNumber', null)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='PO Number'
                          className='form-control'
                          placeholder='Enter PO Number'
                          onChange={e => handlePoNumberSearch(e.target.value)}
                          onBlur={() => handlePoNumberSearch('')}
                          error={Boolean(get(errors, 'errors.poNumber?.value', ''))}
                          helperText={errors.poNumber ? errors.poNumber.message : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={5}>
                <Controller
                  control={control}
                  name='grNumber'
                  rules={{ required: { message: 'This Field is required', value: true } }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={dataGrNumber?.data || []}
                      disabled={!purchaseOrder}
                      fullWidth
                      getOptionLabel={(option: IListGrNumberDropdown) => option.goodsReceiveCode || ''}
                      isOptionEqualToValue={(option, value) =>
                        option.goodsReceivePurchaseOrderId === value.goodsReceivePurchaseOrderId
                      }
                      onChange={(_, value) => {
                        onChange(value)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='GR Number'
                          className='form-control'
                          placeholder='Enter GR Number'
                          error={Boolean(get(errors, 'errors.grNumber?.value', ''))}
                          helperText={errors.grNumber ? errors.grNumber.message : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <LoadingButton
                  loading={isProcessing}
                  color='primary'
                  variant='contained'
                  onClick={onClickProcess}
                  disabled={!Boolean(grNumber)}
                  sx={{ mt: 2 }}
                >
                  Process
                </LoadingButton>
              </Grid>
            </Grid>
            <DataInformation
              deliveryDate={dataDetailInformation?.data?.data.deliveryDate || ''}
              grNumber={dataDetailInformation?.data?.data.goodsReceiveCode || ''}
              poNumber={dataDetailInformation?.data?.data.purchaseOrderCode || ''}
              receiveDate={dataDetailInformation?.data?.data.receiveDate || ''}
              status={dataDetailInformation?.data?.data.purchaseOrderStatus || ''}
            />
            <Grid item md={12} mb={5}>
              <Typography variant='h6' mb={3} sx={{ mt: 4, mb: 3 }}>
                Item Details
              </Typography>
            </Grid>
            <Grid item xs={12} md={12}>
              <MaterialReactTable
                columns={columnsItemDetail(onActionClicks)}
                data={processResponse?.data.data || []}
                initialState={{
                  density: 'spacious',
                  columnVisibility: { qtyBucket: isWarehouseAccount, bucketCode: isWarehouseAccount }
                }}
                enableSorting={false}
                enableTopToolbar={false}
                enableColumnActions={false}
                enableFilters={false}
                enablePagination={false}
                enableBottomToolbar={false}
                enableHiding={false}
                enableDensityToggle={false}
                enableFullScreenToggle={false}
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
                state={{ columnVisibility: { qtyBucket: isWarehouseAccount, bucketCode: isWarehouseAccount } }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              />
            </Grid>
          </CardContent>
          <CardActions sx={{ justifyContent: 'flex-end' }}>
            <LoadingButton
              variant='contained'
              onClick={onSubmitBulk}
              disabled={watch('productList').filter(el => el.isUpdated).length === 0}
              loading={isUploadingImage || isSubmitBulk}
            >
              Submit
            </LoadingButton>
            <LoadingButton
              variant='contained'
              disabled={
                !isSuccessProcess ||
                !Boolean(watch('productList').filter(el => el.isUpdated).length === 0) ||
                !printResGrSlip?.data.isCanPrintReturn
              }
              startIcon={<PrintOutlined />}
              ref={printGrSlip}
              onClick={handlePrint}
            >
              Print GR Slip
            </LoadingButton>
          </CardActions>
          <ModalReturn
            selectedProduct={selectedProduct}
            openModal={isOpenModalReturn}
            toggle={toggleModalReturn}
            onClickOk={onSubmitData}
            indexSelected={indexSelected}
            availableOptions={reasonList?.reasons || []}
            availableOptExpDate={listExpDate || []}
            poNumber={getValues()?.poNumber?.purchaseOrderNumber || ''}
            isMaintain={dataDetailInformation?.data?.data.isMaintainExpiredDate}
          />
          <ModalInformation
            onClickOk={onClickModalOke}
            openModal={isOpenModalConfirmation}
            toggle={toggleModalConfirmation}
            isLoading={isProcessing}
          />
          <ComponentGrSlipPrint
            ref={componentRef}
            goodsReceiveCode={printResGrSlip?.data.goodsReceiveCode || ''}
            originMasterWarehouseName={printResGrSlip?.data.originMasterWarehouseName || ''}
            printBy={printResGrSlip?.data.printBy || ''}
            printDate={printResGrSlip?.data.printDate || ''}
            products={printResGrSlip?.data.products || []}
            purchaseOrderCode={printResGrSlip?.data.purchaseOrderCode || ''}
            purchaseOrderStatus={printResGrSlip?.data.purchaseOrderStatus || ''}
            supplierName={printResGrSlip?.data.supplierName || ''}
            transactionDate={printResGrSlip?.data.transactionDate || ''}
            version={printResGrSlip?.data.version || ''}
            notes={printResGrSlip?.data.notes || ''}
            purchaseOrderId={printResGrSlip?.data.purchaseOrderId || ''}
          />
        </FormProvider>
      </Card>
    </Stack>
  )
}

export default AddGrReturn
