/* React Imports */
import React, { useCallback, useEffect, useState } from 'react'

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
  Autocomplete,
  TextField
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { useForm, Controller, FormProvider } from 'react-hook-form'

/* Custom Imports */
import { DetailPageReturn } from 'src/components'
import columnsItemDetail from './columnsItemDetail'
import {
  useGetSalesOutNumber,
  useGetMutationSalesReturn,
  useImageUploader,
  usePostSubmit,
  useGetMutationDetailProduct
} from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { uploadAll } from 'src/utils'

/** Types Import */
import { IForm, IListDropownSalesOut, ITypeDetail, ITypeProductList, ITypeDetailProduct, IListSite } from 'src/types'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-return'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Sales
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-return'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Sales Order
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add New Sales Order Return
  </Typography>
]

type IPropsAdd = {
  dynamicRoute: string
}

const AddSalesOrderReturn: React.FC<IPropsAdd> = props => {
  /** Params */
  const { dynamicRoute } = props

  /** Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /** States */
  const [searchSalesOut, setSearchSalesOut] = useState<string>('')
  const [selectedProuct, setSelectedProduct] = useState<ITypeProductList | null>(null)
  const [detailProductApi, setDetailProductApi] = useState<ITypeDetailProduct | null>(null)
  const [isDetailPage, setDetailPage] = useState<boolean>(false)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  /** Stores */
  const useFormMethods = useForm<IForm>({
    defaultValues: {
      soNumber: null,
      returnList: [{ reason: null, qty: null, isDoneSubmit: false }],
      qtyBasket: null
    },
    mode: 'all'
  })

  const {
    control,
    formState: { errors, dirtyFields },
    getValues,
    setError,
    setValue,
    clearErrors
  } = useFormMethods

  /** Queries */
  const { data: dataSalesOrderOut } = useGetSalesOutNumber({ search: searchSalesOut, sites: selectedSite?.sitesCode })

  /** Mutations */
  const {
    data: processSalesOutResponse,
    mutateAsync: processSalesOut,
    isSuccess: isProcessingSalesOutSuccess,
    isLoading: isProcessingSalesOut,
    reset: resetProcessSalesOut
  } = useGetMutationSalesReturn()
  const responseDetail: ITypeDetail = processSalesOutResponse?.data.data

  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: mutationSubmit, isLoading: isLoadingSUbmit } = usePostSubmit()
  const { mutateAsync: mutationDetailProduct } = useGetMutationDetailProduct()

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

  /** Functions */
  const toggleDetailPage = useCallback(() => {
    setDetailPage(prev => !prev)
  }, [])

  const handleSalesNumberSearch = debounce((value: string) => {
    setSearchSalesOut(value)
  }, 1000)

  const handleProcessSalesOut = useCallback(async () => {
    const response = await processSalesOut(getValues().soNumber?.salesOrderOutId as string)
    if (response?.status !== 200) return
    dispatch(
      Utils.utilActions.UtilsShowAlert({
        type: 'success',
        msg: 'Success Process Sales Out'
      })
    )
  }, [dispatch, getValues, processSalesOut])

  const onActionClicks = useCallback(
    async (data: ITypeProductList) => {
      const payload = {
        salesOrderOutId: getValues().soNumber?.salesOrderOutId || '',
        salesOrderOutInventoryId: data?.salesOrderOutInventoryId || ''
      }
      const responseDetail = await mutationDetailProduct(payload)
      if (responseDetail?.status === 200) {
        setDetailProductApi(responseDetail?.data.data)
        setSelectedProduct(data)
        toggleDetailPage()
      }
    },
    [getValues, mutationDetailProduct, toggleDetailPage]
  )

  const onSubmitData = useCallback(
    async (data: IForm) => {
      const qtyMax = selectedProuct?.qtyPickAndPack || 0
      const totalReturn = data.returnList.reduce((total, returnData) => total + (returnData.qty as number), 0)
      const totalReturnBefore =
        detailProductApi?.salesOrderReturnInventoryList.reduce(
          (total, returnQty) =>
            total +
            returnQty.salesOrderReturnInventoryReturnList.reduce(
              (totalChild, qty: any) => totalChild + (qty.qty as number),
              0
            ),
          0
        ) || 0

      if (totalReturn + totalReturnBefore > qtyMax) {
        data.returnList.map((el, id) => {
          setError(`returnList.${id}.qty`, {
            type: 'max',
            message: `Total return value shouldn't be more than ${qtyMax}`
          })
        })
        return
      }

      const result = await Promise.all(
        data.returnList.map(async list => {
          const responses = await uploadAll({ documents: list.documents, uploadFunc: uploadImage })
          if (!responses) return Promise.reject('Error Uploading Files')
          return {
            qty: list?.qty?.toString() as string,
            returnCategory: list?.reason?.name as string,
            salesOrderReturnInventoryReturnDocumentList: responses
          }
        })
      )

      if (!result) return Promise.reject('Error Uploading Files')

      const payload = {
        qtyBasket: data?.qtyBasket?.toString() as string,
        salesOrderOutId: data?.soNumber?.salesOrderOutId as string,
        salesOrderOutInventoryId: selectedProuct?.salesOrderOutInventoryId as string,
        salesOrderReturnInventoryReturnList: result
      }

      await mutationSubmit(
        {
          ...payload
        },
        {
          onSuccess: response => {
            if (response) {
              processSalesOut(getValues().soNumber?.salesOrderOutId as string)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Return Data'
                })
              )
              setValue('returnList', [{ reason: null, qty: null, isDoneSubmit: false, documents: [] }])
              setValue('qtyBasket', null)
              clearErrors()
              const payload = {
                salesOrderOutId: getValues().soNumber?.salesOrderOutId || '',
                salesOrderOutInventoryId: selectedProuct?.salesOrderOutInventoryId || ''
              }
              mutationDetailProduct(payload, {
                onSuccess(data) {
                  if (data.status === 200) {
                    setDetailProductApi(data?.data.data)
                  }
                }
              })
            }
          }
        }
      )
    },
    [
      clearErrors,
      detailProductApi?.salesOrderReturnInventoryList,
      dispatch,
      getValues,
      mutationDetailProduct,
      mutationSubmit,
      processSalesOut,
      selectedProuct?.qtyPickAndPack,
      selectedProuct?.salesOrderOutInventoryId,
      setError,
      setValue,
      uploadImage
    ]
  )

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <FormProvider {...useFormMethods}>
          {isDetailPage ? (
            <>
              <DetailPageReturn
                selectedProuct={selectedProuct}
                toggle={toggleDetailPage}
                onClickOk={onSubmitData}
                loadingSubmit={isUploadingImage || isLoadingSUbmit}
                detailProductApi={detailProductApi}
                soNumber={getValues()?.soNumber?.salesOrderNumber || '-'}
                setSelectedOptions={setSelectedOptions}
                selectedOptions={selectedOptions}
              />
            </>
          ) : (
            <>
              <CardHeader title='Add New Sales Order Return' />
              <CardContent>
                <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
                  <Grid item xs={12} md={3}>
                    <Box display='flex' gap={2}>
                      <Controller
                        control={control}
                        name='soNumber'
                        defaultValue={null}
                        rules={{ required: { message: 'This Field is required for Generate', value: true } }}
                        render={({ field: { onChange, ...rest } }) => (
                          <Autocomplete
                            {...rest}
                            options={dataSalesOrderOut?.data.data ?? []}
                            fullWidth
                            getOptionLabel={(option: IListDropownSalesOut) => option.shippingTrackingNumber || ''}
                            isOptionEqualToValue={(option, value) => option.salesOrderOutId === value.salesOrderOutId}
                            onChange={(_, value) => {
                              onChange(value)
                              resetProcessSalesOut()
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                label='ST Number'
                                className='form-control'
                                placeholder='Enter St Number'
                                onChange={e => handleSalesNumberSearch(e.target.value)}
                                onBlur={() => handleSalesNumberSearch('')}
                                error={Boolean(get(errors, 'errors.soNumber?.value', ''))}
                                helperText={errors.soNumber ? errors.soNumber.message : ''}
                              />
                            )}
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={9}>
                    <LoadingButton
                      loading={isProcessingSalesOut}
                      color='primary'
                      variant='contained'
                      onClick={handleProcessSalesOut}
                      disabled={!dirtyFields?.soNumber || isProcessingSalesOutSuccess}
                      sx={{ mt: 2 }}
                    >
                      Process
                    </LoadingButton>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='140px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>Customer Code</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>{responseDetail?.customerCode || '-'}</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>SO Number</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>
                        {isProcessingSalesOutSuccess ? getValues()?.soNumber?.salesOrderNumber : '-'}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>Status</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>{responseDetail?.salesOrderOutStatus || '-'}</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='140px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>Customer Name</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>{responseDetail?.customerName || '-'}</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>ST Number</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>
                        {isProcessingSalesOutSuccess ? getValues()?.soNumber?.shippingTrackingNumber : '-'}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>Warehouse</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>{responseDetail?.masterWarehouseName || '-'}</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='140px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>Delivery Date</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>
                        {isProcessingSalesOutSuccess ? dayjs(responseDetail?.deliveryDate).format('DD MMM YYYY') : '-'}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={8}>
                    <Box display='flex' gap={2}>
                      <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                        <Typography color='#4C4E64AD'>Additional Info</Typography>
                        <Typography color='#4C4E64AD'>:</Typography>
                      </Box>
                      <Typography>{responseDetail?.additionalInfo || '-'}</Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Grid item md={12} mb={5}>
                  <Typography variant='h6' mb={3} sx={{ mt: 4, mb: 3 }}>
                    Item Details
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12}>
                  <MaterialReactTable
                    columns={columnsItemDetail(onActionClicks)}
                    data={responseDetail?.salesOrderProductList || []}
                    initialState={{ density: 'spacious' }}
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
                    muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                  />
                </Grid>
              </CardContent>
            </>
          )}
        </FormProvider>
      </Card>
    </Stack>
  )
}

export default AddSalesOrderReturn
