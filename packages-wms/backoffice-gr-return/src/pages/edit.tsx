/* React Imports */
import React, { useCallback, useState, useRef, useEffect, useContext } from 'react'

/* MUI Imports */
import { Card, Typography, Breadcrumbs, Stack, CardContent, Grid, CardActions, CardHeader } from '@mui/material'
import { NavigateNext, PrintOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import MaterialReactTable from 'material-react-table'
import { useForm, FormProvider, useFieldArray } from 'react-hook-form'
import { useReactToPrint } from 'react-to-print'

/* Custom Imports */
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { ModalReturn } from 'src/components'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import {
  useImageUploader,
  usePostSubmitBulk,
  useGetProductlist,
  useGetMutationDetailProduct,
  useGetImageUrl,
  useGetListReason,
  useGetGrSlip,
  useGetDetailInformation,
  useGetMutationExpDate
} from 'src/hooks'
import columnsItemDetail from './columnsItemDetail'
import { uploadAll } from 'src/utils'
import { ComponentGrSlipPrint, DataInformation } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

/** Types Import */
import { IForm, ITypeProductList, IListReason, TListExpDate } from 'src/types'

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
    Edit Goods Receive Return
  </Typography>
]

type IPropsEdit = {
  goodsReceiveId: string
}

const EditGrReturn: React.FC<IPropsEdit> = props => {
  /** Params */
  const { goodsReceiveId } = props

  /** Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const componentRef = useRef(null)
  const printGrSlip = useRef<HTMLButtonElement>(null)
  const ability = useContext(AbilityContext)
  const canManage = ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])

  /** States */
  const [isOpenModalReturn, setIsModalReturn] = useState<boolean>(false)
  const [selectedProduct, setSelectedProduct] = useState<ITypeProductList | null>(null)
  const [indexSelected, setIndexSelected] = useState<number>(0)
  const [poNumber, setPoNumber] = useState<string>('')
  const [listExpDate, setListExpDate] = useState<TListExpDate[]>([])
  const [isWarehouse, setIsWarehouse] = useState<boolean>(false)

  /** Stores */
  const useFormMethods = useForm<IForm>({
    defaultValues: {
      grNumber: null,
      poNumber: null,
      productList: [
        {
          goodsReceivePurchaseOrderProductId: '',
          isUpdated: false,
          returnList: [{ reason: null, qty: null, isDoneSubmit: false, expDate: null }]
        }
      ]
    },
    reValidateMode: 'onChange',
    mode: 'all'
  })

  const {
    watch,
    getValues,
    setValue,
    setError,
    clearErrors,
    control,
    formState: { isValid }
  } = useFormMethods
  const { update } = useFieldArray({ name: 'productList', control })

  /** Queries */
  const getProductList = useGetProductlist({ goodsReceiveId })
  const { data: resProductList } = getProductList
  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList
  const dataPrintGrSlip = useGetGrSlip({ goodsReceivePurchaseOrderId: goodsReceiveId })
  const { data: printResGrSlip, refetch: refetchGrSlip } = dataPrintGrSlip
  const detailInformation = useGetDetailInformation({ gRPOReturnId: goodsReceiveId })

  /** Mutations */
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: mutationSubmitBulk, isLoading: isSubmitBulk } = usePostSubmitBulk()
  const { mutateAsync: mutationDetail } = useGetMutationDetailProduct()
  const { mutateAsync: getImageUrl } = useGetImageUrl()
  const { mutateAsync: mutationExpDate } = useGetMutationExpDate()

  /** Functions */
  const toggleModalReturn = useCallback(() => {
    setIsModalReturn(prev => !prev)
    clearErrors()
    refetchGrSlip()
  }, [clearErrors, refetchGrSlip])

  const onActionClicks = useCallback(
    async (row: ITypeProductList, index: number) => {
      setIndexSelected(index)
      const payloadExp = {
        purchaseOrderProductId: row.purchaseOrderProductId,
        goodsReceivePurchaseOrderId: row.goodsReceivePurchaseOrderId,
        bucketCode: row.bucketCode
      }
      await mutationExpDate(
        { ...payloadExp },
        {
          onSuccess(data) {
            if (data) {
              setListExpDate(data.data.data)
            }
          }
        }
      )

      const payload = {
        goodsReceivePurchaseOrderProductId: row.goodsReceivePurchaseOrderProductId as string
      }

      if (watch(`productList.${index}.goodsReceivePurchaseOrderProductId`)) {
        setIndexSelected(index)
        setSelectedProduct(row)
        toggleModalReturn()
      } else {
        const responseDetail = await mutationDetail(payload)
        if (responseDetail?.status === 200) {
          const result = await Promise.all(
            responseDetail.data.data.map(async list => {
              const imageResponses = await Promise.all(
                list.documents.map(async document => {
                  if (document.documentUrl.startsWith('https://')) {
                    return {
                      src: document.documentUrl,
                      file: null,
                      isAlreadyUploaded: true,
                      imageId: document.documentUrl
                    }
                  }
                  const imageResponse = await getImageUrl(document.documentUrl)
                  if (!imageResponse) return Promise.reject('Error Getting Files')
                  return {
                    src: imageResponse.data.data.link,
                    file: null,
                    isAlreadyUploaded: true,
                    imageId: document.documentUrl
                  }
                })
              )
              if (!imageResponses) return Promise.reject('Error Getting Files')
              return {
                reason: reasonList?.reasons.find(reason => reason.name === list.returnCategory) as IListReason,
                qty: Number(list.qty) as number,
                isDoneSubmit: true,
                expDate: {
                  goodsReceivePurchaseOrderProductId: list.goodsReceivePurchaseOrderProductId,
                  expiredDate: list.expiredDate,
                  qtyAvailable: list.qty
                },
                documents: imageResponses,
                isUpdated: false,
                goodsReceivePurchaseOrderReturnProductReturnId: list.goodsReceivePurchaseOrderReturnProductReturnId
              }
            })
          )
          if (!result) return Promise.reject('Error Getting Files')
          const formattedData = {
            goodsReceivePurchaseOrderProductId: row.goodsReceivePurchaseOrderProductId as string,
            isUpdated: true,
            returnList: result
          }
          if (responseDetail?.data.data.length === 0) {
            const format = {
              goodsReceivePurchaseOrderProductId: row.goodsReceivePurchaseOrderProductId as string,
              isUpdated: true,
              returnList: [
                {
                  reason: null,
                  qty: null,
                  isDoneSubmit: true,
                  expDate:
                    row.isHasExpiredDate && detailInformation?.data?.data.isMaintainExpiredDate
                      ? null
                      : {
                          goodsReceivePurchaseOrderProductId: row.goodsReceivePurchaseOrderProductId,
                          expiredDate: row.expiredDate,
                          qtyAvailable: row.qtyReceived
                        },
                  documents: [],
                  isUpdated: false
                }
              ]
            }
            update(index, format)
            setPoNumber(detailInformation?.data?.data.purchaseOrderCode || '')
            setSelectedProduct(row)
            toggleModalReturn()
            return
          }
          setPoNumber(detailInformation?.data?.data.purchaseOrderCode || '')
          update(index, formattedData)
          setSelectedProduct(row)
          toggleModalReturn()
        }
      }
    },
    [
      detailInformation?.data?.data.isMaintainExpiredDate,
      detailInformation?.data?.data.purchaseOrderCode,
      getImageUrl,
      mutationDetail,
      mutationExpDate,
      reasonList?.reasons,
      toggleModalReturn,
      update,
      watch
    ]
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
            el.returnList
              .filter(ftr => ftr.isUpdated)
              .map(async child => {
                const responses = await uploadAll({ documents: child.documents, uploadFunc: uploadImage })
                if (!responses) return Promise.reject('Error Uploading Files')
                return {
                  goodsReceivePurchaseOrderProductId: child.expDate?.goodsReceivePurchaseOrderProductId,
                  qty: child?.qty as number,
                  returnCategory: child?.reason?.name as string,
                  documents: responses,
                  goodsReceivePurchaseOrderReturnProductReturnId: child.goodsReceivePurchaseOrderReturnProductReturnId
                }
              })
          )
          return categories
        })
    )
    const payload = {
      goodsReceivePurchaseOrderId: goodsReceiveId,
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
  }, [dispatch, getValues, goodsReceiveId, mutationSubmitBulk, router, uploadImage])

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  /** Side Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (detailInformation.isSuccess) {
      setIsWarehouse(detailInformation?.data.data.persona === 'WAREHOUSE')
    }
  }, [detailInformation.data?.data.persona, detailInformation.isSuccess])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <FormProvider {...useFormMethods}>
          <CardHeader
            title='Good Receive Return'
            sx={{
              borderBottomWidth: '1px',
              borderBottomStyle: 'solid',
              borderBottomColor: 'divider',
              marginBottom: '20px'
            }}
          />
          <CardContent>
            <DataInformation
              deliveryDate={detailInformation?.data?.data.deliveryDate || ''}
              grNumber={detailInformation?.data?.data.goodsReceiveCode || ''}
              poNumber={detailInformation?.data?.data.purchaseOrderCode || ''}
              receiveDate={detailInformation?.data?.data.receiveDate || ''}
              status={detailInformation?.data?.data.purchaseOrderStatus || ''}
            />
            <Grid item md={12} mb={5}>
              <Typography variant='h6' mb={3} sx={{ mt: 4, mb: 3 }}>
                Item Details
              </Typography>
            </Grid>
            <Grid item xs={12} md={12}>
              <MaterialReactTable
                columns={columnsItemDetail(onActionClicks)}
                data={resProductList?.data || []}
                initialState={{
                  density: 'spacious',
                  columnVisibility: { qtyBucket: isWarehouse, bucketCode: isWarehouse, action: canManage }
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
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                state={{ columnVisibility: { qtyBucket: isWarehouse, bucketCode: isWarehouse, action: canManage } }}
              />
            </Grid>
          </CardContent>
          <CardActions sx={{ justifyContent: 'flex-end' }}>
            {canManage && (
              <LoadingButton
                variant='contained'
                onClick={onSubmitBulk}
                disabled={
                  ([] as any).concat(...watch('productList').map(el => el.returnList.filter(child => child.isUpdated)))
                    .length === 0 || !isValid
                }
                loading={isUploadingImage || isSubmitBulk}
              >
                Submit
              </LoadingButton>
            )}
            <LoadingButton
              variant='contained'
              disabled={!printResGrSlip?.data.isCanPrintReturn}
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
            poNumber={poNumber}
            availableOptions={reasonList?.reasons || []}
            isMaintain={detailInformation?.data?.data.isMaintainExpiredDate || false}
            availableOptExpDate={listExpDate || []}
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

export default EditGrReturn
