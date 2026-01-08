/* React Imports */
import React, { useContext, useRef, useState, useEffect, useMemo } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  Box,
  Typography,
  CircularProgress,
  Button
} from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useReactToPrint } from 'react-to-print'
import { NumericFormat } from 'react-number-format'
import { useForm, FormProvider } from 'react-hook-form'
import {
  BasketComponentToPrint,
  DirtyFormModal,
  PrintLabelModal,
  QuantityWarnModal,
  ReturnConfirmationModal,
  ReturnList,
  SubmitConfirmationModal
} from 'src/components'
import {
  useGetDetailSubmittedForm,
  useGetImageUrl,
  useGetListReason,
  useProductContext,
  useReturnGoodsReceive
} from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Type Imports */
import type { IListReason, IProductList, IPropsReturnGoodsReceiveFormInput } from 'src/types'

const ReturnFormPage: React.FC = () => {
  /* Refs */
  const basketComponentRef = useRef(null)

  /* States */
  const [formDefaultValues, setFormDefaultValues] = useState<IPropsReturnGoodsReceiveFormInput>({
    expiredDate: '',
    qtyReceived: '',
    documents: [],
    returnList: []
  })

  /* Mutations */
  const dataDetailSubmittedForm = useGetDetailSubmittedForm()
  const { data: detailSubmittedForm, mutateAsync: getDetailSubmittedForm } = dataDetailSubmittedForm

  const {
    mutate: returnGoodsReceive,
    isLoading: isReturningGoodsReceive,
    isSuccess: isSuccessReturningGoodsReceive,
    reset: resetReturnGoodsReceive
  } = useReturnGoodsReceive()
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Hooks */
  const persona = useAppSelector(state => state?.auth?.userData?.persona)
  const router = useRouter()
  const ability = useContext(AbilityContext)

  const {
    purchaseOrderCode,
    purchaseOrderStatus,
    goodsReceiveCode,
    selectedProduct,
    setSelectedProduct,
    gRPOProductId: contextGRPOProductId,
    setGRPOProductId: contextSetGRPOProductId,
    setGoodsReceiveFormPageMode
  } = useProductContext()

  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => {
      window.focus()
      setGoodsReceiveFormPageMode(null)
    }
  })

  const useFormMethods = useForm<IPropsReturnGoodsReceiveFormInput>({
    values: formDefaultValues
  })

  const {
    setValue,
    setError,
    clearErrors,
    watch,
    handleSubmit,
    formState: { isDirty }
  } = useFormMethods

  const [currentQtyReceived, returnListFormData, documents] = watch(['qtyReceived', 'returnList', 'documents'])

  /* States */
  const [enableInitialLoading, setEnableInitialLoading] = useState(contextGRPOProductId ? true : false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [isReturnConfirmationModalOpen, setIsReturnConfirmationModalOpen] = useState(false)
  const [isReturnSwitchActive, setIsReturnSwitchActive] = useState(false)
  const [isDirtyFormModalOpen, setIsDirtyFormModalOpen] = useState(false)
  const [isPrintLabelModalOpen, setIsPrintLabelModalOpen] = useState(false)
  const [isQuantityWarnModalOpen, setIsQuantityWarnModalOpen] = useState(false)

  /* Queries */
  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList

  /* Functions */
  const toggleDirtyFormModal = () => setIsDirtyFormModalOpen(prev => !prev)
  const toggleQuantityModal = () => setIsQuantityWarnModalOpen(prev => !prev)

  const showConfirmationModal = (data: IPropsReturnGoodsReceiveFormInput) => {
    if (detailSubmittedForm) {
      const totalReturn = data.returnList.reduce((total, returnData) => total + (returnData.qtyReturn as number), 0)
      if (totalReturn > detailSubmittedForm.data.qtyReceived) {
        setError('returnList', {
          type: 'max',
          message: `Total return value shouldn't be more than ${detailSubmittedForm.data.qtyReceived}`
        })
        return
      }
      const totalQuantitySubmitted = (data.qtyReceived as number) + totalReturn
      if (totalQuantitySubmitted > detailSubmittedForm.data.qtyOutstanding) return toggleQuantityModal()
    }
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = async (data: IPropsReturnGoodsReceiveFormInput) => {
    if (detailSubmittedForm) {
      const returnList = data.returnList.map(returnData => {
        const existingReturnData = detailSubmittedForm.data.returns.find(
          existingReturn => existingReturn.reason === returnData.reason?.name
        )
        return {
          qtyReturn: existingReturnData
            ? (returnData.qtyReturn as number) - existingReturnData.qtyReturn
            : (returnData.qtyReturn as number),
          reason: returnData.reason?.name as string
        }
      })
      returnGoodsReceive(
        {
          purchaseOrderProductId: selectedProduct?.purchaseOrderProductId as string,
          gRPOProductId: contextGRPOProductId,
          returnList: returnList
        },
        {
          onSuccess: async () => {
            setIsSubmitConfirmationModalOpen(false)
            const detail = await getDetailSubmittedForm(contextGRPOProductId)
            setSelectedProduct(
              prev =>
                ({
                  ...prev,
                  qtyOutstanding: detail.data.qtyOutstanding
                }) as IProductList
            )
            if (isWarehouse) {
              setIsPrintLabelModalOpen(true)
            } else {
              setGoodsReceiveFormPageMode(null)
            }
          }
        }
      )
    }
  }

  /* Effects */
  useEffect(() => {
    if (contextGRPOProductId) {
      getDetailSubmittedForm(contextGRPOProductId)
    }
  }, [getDetailSubmittedForm, contextGRPOProductId])

  useEffect(() => {
    if (detailSubmittedForm && reasonList) {
      if (detailSubmittedForm.data.documents.length) {
        ;(async () => {
          const responses = await Promise.all(
            detailSubmittedForm.data.documents.map(async document => {
              if (document.documentUrl.startsWith('https://')) {
                return {
                  src: document.documentUrl,
                  file: null
                }
              }
              const imageResponse = await getImageUrl(document.documentUrl)
              if (!imageResponse) return Promise.reject('Error Getting Files')
              return {
                src: imageResponse.data.data.link,
                file: null
              }
            })
          )
          setFormDefaultValues({
            qtyReceived: detailSubmittedForm.data.qtyReceived ?? 0,
            expiredDate: detailSubmittedForm.data.expiredDate ?? '',
            documents: responses,
            returnList: detailSubmittedForm.data.returns.map(returnData => ({
              qtyReturn: returnData.qtyReturn,
              reason: reasonList.reasons.find(reason => reason.name === returnData.reason) as IListReason
            }))
          })
          setEnableInitialLoading(false)
        })()
      }
    }
  }, [setEnableInitialLoading, getImageUrl, detailSubmittedForm, reasonList])

  useEffect(() => {
    return () => contextSetGRPOProductId('')
  }, [contextSetGRPOProductId])

  /* Variables */
  const isWarehouse = persona === 'WAREHOUSE'
  const isGoodsReceiveClosed = purchaseOrderStatus === 'CLOSED'

  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  const initialSelectedOptions = useMemo(
    () => detailSubmittedForm?.data.returns.map(returnData => returnData.reason),
    [detailSubmittedForm]
  )

  const totalReturnedItem = detailSubmittedForm?.data.returns.reduce(
    (total, returnData) => total + (returnData.qtyReturn as number),
    0
  )
  const totalCurrentReturnItem =
    returnListFormData?.reduce((total, returnData) => total + (returnData.qtyReturn as number), 0) || 0

  return enableInitialLoading ? (
    <Card>
      <CardContent sx={{ textAlign: 'center' }}>
        <CircularProgress size={50} />
      </CardContent>
    </Card>
  ) : (
    <>
      <Card>
        <CardHeader title='Return Item' />
        <CardContent sx={{ borderBottom: '1px solid #4C4E6438' }}>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2 }}>
            <Grid item xs={12} md='auto'>
              <img
                src={documents?.[0]?.src || ''}
                alt='preview-image'
                style={{
                  cursor: documents?.[0]?.src ? 'pointer' : 'default',
                  width: 150,
                  height: 150,
                  objectFit: 'cover',
                  objectPosition: 'center',
                  borderRadius: documents?.[0]?.src ? 10 : undefined
                }}
              />
            </Grid>
            <Grid item xs={12} md>
              <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: { xs: undefined, md: 2 }, mb: 4 }}>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>PO Number</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{purchaseOrderCode || '-'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>PO QTY</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>
                      <NumericFormat
                        value={selectedProduct?.qtyPurchaseOrder ?? 0}
                        thousandSeparator=','
                        decimalScale={2}
                        displayType='text'
                        renderText={formattedValue => <>{formattedValue}</>}
                      />
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>GR Number</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{goodsReceiveCode || '-'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Receive</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>
                      {detailSubmittedForm ? (
                        <NumericFormat
                          value={detailSubmittedForm?.data.qtyReceived ?? 0}
                          thousandSeparator=','
                          decimalScale={2}
                          displayType='text'
                          renderText={formattedValue => (
                            <>{`${formattedValue} ${detailSubmittedForm?.data.unitOfMeasure || ''}`}</>
                          )}
                        />
                      ) : (
                        '-'
                      )}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Item Name</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{selectedProduct?.productName || '-'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Expired Date</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>
                      {detailSubmittedForm ? dayjs(detailSubmittedForm.data.expiredDate).format('DD MMM YYYY') : '-'}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>UOM</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{selectedProduct?.unitOfMeasure || '-'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Outstanding QTY</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>
                      <NumericFormat
                        value={selectedProduct?.qtyOutstanding ?? 0}
                        thousandSeparator=','
                        decimalScale={2}
                        displayType='text'
                        renderText={formattedValue => <>{formattedValue}</>}
                      />
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
        <CardContent>
          <FormProvider {...useFormMethods}>
            <ReturnList
              disabled={isGoodsReceiveClosed}
              canManage={canManage}
              options={reasonList?.reasons ?? []}
              initialSelectedOptions={initialSelectedOptions}
            />
          </FormProvider>
        </CardContent>
      </Card>
      <Card>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button
            size='large'
            variant='outlined'
            color='primary'
            onClick={() => (isDirty ? toggleDirtyFormModal() : setGoodsReceiveFormPageMode(null))}
          >
            Cancel
          </Button>
          {canManage && !isGoodsReceiveClosed ? (
            <LoadingButton
              size='large'
              variant='contained'
              loading={isReturningGoodsReceive}
              disabled={!isDirty}
              onClick={handleSubmit(showConfirmationModal)}
            >
              Update
            </LoadingButton>
          ) : null}
        </CardActions>
      </Card>
      <BasketComponentToPrint ref={basketComponentRef} data={detailSubmittedForm?.data} />
      <DirtyFormModal
        open={isDirtyFormModalOpen}
        onClose={toggleDirtyFormModal}
        onConfirmButtonClick={() => setGoodsReceiveFormPageMode(null)}
      />
      <PrintLabelModal
        open={isPrintLabelModalOpen}
        onClose={() => {
          setGoodsReceiveFormPageMode(null)
          setIsPrintLabelModalOpen(false)
        }}
        onConfirmButtonClick={() => {
          setIsPrintLabelModalOpen(false)
          handleBasketPrint()
        }}
      />
      <QuantityWarnModal
        open={isQuantityWarnModalOpen}
        onClose={toggleQuantityModal}
        onConfirmButtonClick={toggleQuantityModal}
      />
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={isReturningGoodsReceive}
        isConfirmButtonDisabled={isSuccessReturningGoodsReceive}
        onConfirmButtonClick={handleSubmit(onSubmit)}
        onExited={() => isSuccessReturningGoodsReceive && resetReturnGoodsReceive()}
      />
      <ReturnConfirmationModal
        open={isReturnConfirmationModalOpen}
        onClose={() => setIsReturnConfirmationModalOpen(false)}
        isReturnActive={isReturnSwitchActive}
        defaultQtyReceived={detailSubmittedForm?.data.qtyReceived || 0}
        currentQtyReceived={Number(currentQtyReceived) || 0}
        defaultQtyReturn={totalReturnedItem || 0}
        currentQtyReturn={totalCurrentReturnItem || 0}
        onConfirmButtonClick={() => {
          if (reasonList && detailSubmittedForm) {
            if (isReturnSwitchActive) {
              setValue(
                'returnList',
                detailSubmittedForm.data.returns.map(returnData => ({
                  qtyReturn: returnData.qtyReturn,
                  reason: reasonList.reasons.find(reason => reason.name === returnData.reason) as IListReason
                })),
                { shouldTouch: false, shouldDirty: false }
              )
              clearErrors('returnList')
            } else {
              setValue('qtyReceived', detailSubmittedForm.data.qtyReceived, { shouldTouch: false, shouldDirty: false })
            }
            setIsReturnSwitchActive(prev => !prev)
            setIsReturnConfirmationModalOpen(prev => !prev)
          }
        }}
      />
    </>
  )
}

export default ReturnFormPage
