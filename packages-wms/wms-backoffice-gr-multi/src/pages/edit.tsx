/* React Imports */
import React, { FC, useEffect, useCallback, useState, useRef, useContext } from 'react'

/* MUI Imports */
import { Card, CardHeader, Typography, Breadcrumbs, Stack, CardContent, Grid, Box, Chip } from '@mui/material'
import { NavigateNext, ContentPaste } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import { useForm, FormProvider, useFieldArray } from 'react-hook-form'
import { useReactToPrint } from 'react-to-print'
import { useRouter } from 'next/router'

/* Custom Imports */
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import {
  useGetDetailInformation,
  useGetDetailProductList,
  useGetImageUrl,
  useGetSubmittedData,
  uesPostSubmitGr,
  useGetGrSlip
} from 'src/hooks'
import { TableItemList, AccordionInformation, ModalSuccessSubmit, ComponentGrSlipPrint } from 'src/components'
import { IForm, IDetailSubmitted } from 'src/types'
import { formatSentence } from '../utils'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/good-receive-multi' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock In</Typography>
  </Link>,
  <Link key='2' href='/wms/good-receive-multi' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Goods Receive</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Detail Goods Receive
  </Typography>
]

type IPropsAdd = {
  purchaseOrderId: string
}

const EditGoodsReceive: FC<IPropsAdd> = props => {
  /** Params */
  const { purchaseOrderId } = props

  /** Hooks */
  const router = useRouter()
  const componentRef = useRef(null)
  const ability = useContext(AbilityContext)
  const canManage = ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])

  /** States */
  const [formattedResponse, setFormattedResponse] = useState<IDetailSubmitted[]>([])
  const [isOpenModalSuccess, setIsOpenModalSuccess] = useState<boolean>(false)
  const [grPoId, setGrPoId] = useState<string>('')

  /** Queries */
  const dataDetailInformation = useGetDetailInformation({ purchaseOrderId })
  const {
    data: resDetailIInformation,
    refetch: refetchDetailInformation,
    isSuccess: isSuccessDetailInformation
  } = dataDetailInformation

  const dataProductList = useGetDetailProductList({ purchaseOrderId })
  const { data: resProductList, isSuccess: isSuccessProuctlist, refetch: refetchProductList } = dataProductList

  const dataSubmitted = useGetSubmittedData({ purchaseOrderId })
  const { data: resDataSubmited, refetch: refetchSubmittedData, isSuccess: isSuccessDetailSubmitted } = dataSubmitted

  const dataPrintGrSlip = useGetGrSlip({ goodsReceivePurchaseOrderId: grPoId })
  const { data: printResGrSlip } = dataPrintGrSlip

  /** Vars */
  const isWarehouseAccount = resDetailIInformation?.data.persona === 'WAREHOUSE'
  const statusForDisabled =
    resDetailIInformation?.data.purchaseOrderStatus === 'CLOSED' ||
    resDetailIInformation?.data.purchaseOrderStatus === 'COMPLETED'

  /** Mutations */
  const { mutateAsync: getImageUrl } = useGetImageUrl()
  const { mutateAsync: mutationSubmitGr, isLoading: isLoadingSubmitGr } = uesPostSubmitGr()

  /** Stores */
  const useFormMethods = useForm<IForm>({
    defaultValues: {
      purchaseOrderId: purchaseOrderId,
      productList: [],
      isCanSubmitState: false
    },
    reValidateMode: 'onChange',
    mode: 'all'
  })

  const { control, reset, setValue, watch } = useFormMethods

  const { replace } = useFieldArray({ control, name: 'productList' })

  /** Sided Effects */
  useEffect(() => {
    if (isSuccessDetailInformation) {
      setValue('isCanSubmitState', resDetailIInformation?.data.isCanSubmit)
    }
  }, [setValue, isSuccessDetailInformation, resDetailIInformation?.data.isCanSubmit])

  useEffect(() => {
    if (isSuccessProuctlist) {
      ;(async () => {
        const res = resProductList?.data
        const result = await Promise.all(
          res.map(async list => {
            if (list.savedProducts.length === 0) {
              return {
                ...list,
                savedProducts: [
                  {
                    qtyReceive: null,
                    basket: null,
                    expiredDate: null,
                    isSubmitted: false,
                    receiveUom: null,
                    documents: []
                  }
                ]
              }
            }
            const svdProduct = await Promise.all(
              list.savedProducts.map(async detailProd => {
                const imgRes = await Promise.all(
                  detailProd.documents.map(async doc => {
                    if (doc.documentUrl.startsWith('https://')) {
                      return {
                        src: doc.documentUrl,
                        file: null,
                        isAlreadyUploaded: true,
                        imageId: doc.documentUrl
                      }
                    }
                    const imageResponse = await getImageUrl(doc.documentUrl)
                    if (!imageResponse) return Promise.reject('Error Getting Files')
                    return {
                      src: imageResponse.data.data.link,
                      file: null,
                      isAlreadyUploaded: true,
                      imageId: doc.documentUrl
                    }
                  })
                )
                if (!imgRes) return Promise.reject('Error Getting Files')
                return {
                  qtyReceive: detailProd.qtyReceived,
                  basket: detailProd.qtyBucket,
                  expiredDate: detailProd.expiredDate,
                  goodsReceivePurchaseOrderProductId: detailProd.gRPOProductId,
                  productType: detailProd.productType,
                  isSubmitted: true,
                  receiveUom: {
                    productId: detailProd.productId,
                    productName: detailProd.productName,
                    productCode: detailProd.productCode,
                    unitOfMeasure: detailProd.unitOfMeasure,
                    conversionValue: 0
                  },
                  documents: imgRes
                }
              })
            )
            if (!svdProduct) return Promise.reject('Error Getting Files')
            return {
              ...list,
              savedProducts: svdProduct
            }
          })
        )
        if (!result) return Promise.reject('Error Getting Files')

        replace(result)
      })()
    }
  }, [getImageUrl, isSuccessProuctlist, isWarehouseAccount, replace, resProductList?.data])

  useEffect(() => {
    if (isSuccessDetailSubmitted) {
      ;(async () => {
        const result = await Promise.all(
          resDataSubmited?.data.map(async list => {
            const product = await Promise.all(
              list.products.map(async el => {
                const imgDoc = await Promise.all(
                  el.documents.map(async doc => {
                    if (doc.documentUrl.startsWith('https://')) {
                      return {
                        documentThumbnailUrl: doc.documentThumbnailUrl,
                        documentType: doc.documentType,
                        documentUrl: doc.documentUrl
                      }
                    }
                    const imageResponse = await getImageUrl(doc.documentUrl)
                    if (!imageResponse) return Promise.reject('Error Getting Files')
                    return {
                      documentThumbnailUrl: doc.documentThumbnailUrl,
                      documentType: doc.documentType,
                      documentUrl: imageResponse.data.data.link
                    }
                  })
                )
                return {
                  ...el,
                  documents: imgDoc
                }
              })
            )
            return {
              ...list,
              products: product
            }
          })
        )
        setFormattedResponse(result)
      })()
    }
  }, [getImageUrl, isSuccessDetailSubmitted, isWarehouseAccount, resDataSubmited?.data])

  /** Functions */
  const onToggleModalSuccess = () => setIsOpenModalSuccess(prev => !prev)

  const onRefetchQueries = useCallback(() => {
    refetchDetailInformation()
    refetchProductList()
    refetchSubmittedData()
  }, [refetchDetailInformation, refetchProductList, refetchSubmittedData])

  const onSubmitGr = useCallback(() => {
    const payload = {
      purchaseOrderId
    }
    mutationSubmitGr(
      { ...payload },
      {
        onSuccess(data) {
          if (data) {
            onRefetchQueries()
            reset()
            if (data) {
              setGrPoId(data.data.goodsReceivePurchaseOrderId)
              onToggleModalSuccess()
            }
          }
        }
      }
    )
  }, [mutationSubmitGr, onRefetchQueries, purchaseOrderId, reset])

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => {
      window.focus()
      onToggleModalSuccess()
    }
  })

  /** Render Functions */
  const renderStatus = (status: string) => {
    switch (formatSentence(status)) {
      case 'New':
        return <Chip size='small' label='New' color='info' />
      case 'Draft':
        return <Chip size='small' label='Draft' color='primary' />
      case 'Withdraw':
        return <Chip size='small' label='Withdraw' color='error' />
      case 'Authorized':
        return <Chip size='small' label='Authorized' color='success' />
      case 'In Progress':
        return <Chip size='small' label='In Progress' color='primary' />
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
        <CardHeader title='Detail Goods Receive' />
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{resDetailIInformation?.data.purchaseOrderCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Destination</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{resDetailIInformation?.data.originMasterWarehouseName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {resDetailIInformation?.data.purchaseOrderStatus
                    ? renderStatus(resDetailIInformation?.data.purchaseOrderStatus)
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Delivery Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {resDetailIInformation?.data.deliveryDate
                    ? dayjs(resDetailIInformation?.data.deliveryDate).format('DD MMM YYYY')
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={8}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Supplier</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{resDetailIInformation?.data.supplierName || '-'}</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography variant='h6' my={5}>
            Item List
          </Typography>
          <FormProvider {...useFormMethods}>
            <TableItemList
              persona={resDetailIInformation?.data.persona}
              statusForDisabled={statusForDisabled}
              canManage={canManage}
            />
          </FormProvider>

          {!statusForDisabled && (
            <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='contained'
                  disabled={!watch('isCanSubmitState') || !canManage}
                  loading={isLoadingSubmitGr}
                  onClick={onSubmitGr}
                >
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader title={`Good Receive: ${resDetailIInformation?.data.purchaseOrderCode || '-'}`} />
        <CardContent>
          {formattedResponse && formattedResponse.length > 0 ? (
            formattedResponse.map(el => (
              <AccordionInformation data={el} persona={resDetailIInformation?.data.persona} />
            ))
          ) : (
            <Box
              sx={{
                border: '2px solid rgba(76, 78, 100, 0.22)',
                borderRadius: '10px',
                p: 5,
                my: 6,
                textAlign: 'center'
              }}
            >
              <ContentPaste />
              <Typography fontStyle='italic'>No Data</Typography>
            </Box>
          )}
        </CardContent>
      </Card>
      <ModalSuccessSubmit onClickOk={handlePrint} openModal={isOpenModalSuccess} toggle={onToggleModalSuccess} />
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
    </Stack>
  )
}

export default EditGoodsReceive
