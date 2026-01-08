/* React Imports */
import React, { FC, useCallback, useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, Typography, Breadcrumbs, Stack, CardContent, Grid, Box } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useForm, FormProvider } from 'react-hook-form'
import dayjs from 'dayjs'

/* Custom Imports */
import { DetailPageReturn } from 'src/components'
import columnsItemDetail from './columnsItemDetail'
import { useImageUploader, usePostSubmit, useGetMutationDetailProduct, useGetDetailTransaction } from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { uploadAll } from 'src/utils'

/** Types Import */
import { IForm, ITypeProductList, ITypeDetailProduct } from 'src/types'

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
    Process Sales Order Return
  </Typography>
]

type IPropsAdd = {
  salesOrderOutId: string
}

const ProcessSalesOrderReturn: FC<IPropsAdd> = props => {
  /** Params */
  const { salesOrderOutId } = props

  /** Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /** States */
  const [selectedProuct, setSelectedProduct] = useState<ITypeProductList | null>(null)
  const [detailProductApi, setDetailProductApi] = useState<ITypeDetailProduct | null>(null)
  const [isNavigateBack, setIsNavigateBack] = useState<boolean>(false)
  const [isDetailPage, setDetailPage] = useState<boolean>(false)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  /** Stores */
  const useFormMethods = useForm<IForm>({
    defaultValues: {
      soNumber: null,
      returnList: [{ reason: null, qty: null, isDoneSubmit: false }]
    },
    reValidateMode: 'onChange',
    mode: 'all'
  })

  const { setError, setValue, clearErrors } = useFormMethods

  /** Queries */
  const { data, refetch, isSuccess } = useGetDetailTransaction({ salesOrderOutId })
  const responseDetail = data?.data

  /** Mutations */
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: mutationSubmit, isLoading: isLoadingSUbmit } = usePostSubmit()
  const { mutateAsync: mutationDetailProduct } = useGetMutationDetailProduct()

  /** Functions */
  const toggleDetailPage = useCallback(() => {
    setDetailPage(prev => !prev)
  }, [])

  const onActionClicks = useCallback(
    async (data: ITypeProductList) => {
      const payload = {
        salesOrderOutId: salesOrderOutId,
        salesOrderOutInventoryId: data?.salesOrderOutInventoryId || ''
      }
      const responseDetail = await mutationDetailProduct(payload)
      if (responseDetail?.status === 200) {
        setDetailProductApi(responseDetail?.data.data)
        setSelectedProduct(data)
        toggleDetailPage()
      }
    },
    [mutationDetailProduct, salesOrderOutId, toggleDetailPage]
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
        salesOrderOutId: salesOrderOutId,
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
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Return Data'
                })
              )
              setSelectedOptions([])
              setValue('returnList', [{ reason: null, qty: null, isDoneSubmit: false, documents: [] }])
              setValue('qtyBasket', null)
              clearErrors()
              const payload = {
                salesOrderOutId,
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
      mutationDetailProduct,
      mutationSubmit,
      refetch,
      salesOrderOutId,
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
                soNumber={responseDetail?.salesOrderNumber || '-'}
                setSelectedOptions={setSelectedOptions}
                selectedOptions={selectedOptions}
              />
            </>
          ) : (
            <>
              <CardHeader
                title='Process Sales Order Return'
                action={
                  <LoadingButton
                    variant='outlined'
                    loading={isNavigateBack}
                    onClick={() => {
                      setIsNavigateBack(true)
                      router.back()
                    }}
                  >
                    Back
                  </LoadingButton>
                }
              />
              <CardContent>
                <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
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
                      <Typography>{responseDetail?.salesOrderNumber || '-'}</Typography>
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
                      <Typography>{responseDetail?.shippingTrackingNumber || '-'}</Typography>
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
                        {isSuccess ? dayjs(responseDetail?.deliveryDate).format('DD MMM YYYY') : '-'}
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

export default ProcessSalesOrderReturn
