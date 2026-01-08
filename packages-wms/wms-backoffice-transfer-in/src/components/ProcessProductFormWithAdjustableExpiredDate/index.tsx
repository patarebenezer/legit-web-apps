/* React Imports */
import React, { useContext, useEffect, useRef, useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Grid, Box, Typography, Button, CardActions } from '@mui/material'

/* Icon Imports */
import { Add } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import numbro from 'numbro'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useReactToPrint } from 'react-to-print'
import { formatNumber, uploadAll } from 'src/utils'
import { useForm, FormProvider } from 'react-hook-form'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import {
  DirtyFormModal,
  PrintLabelModal,
  BasketComponentToPrint,
  ReturnList,
  QuantityWarnModal,
  SubmitConfirmationModal,
  TableItemList,
  ReacceptQuantityWarningModal
} from 'src/components'
import {
  useGetDetailInventoryTransferIn,
  useGetInventoryQr,
  useGetListReason,
  useImageUploader,
  useTransferInContext,
  useRegisterTransferIn,
  useGetImageUrl
} from 'src/hooks'

/* Type Imports */
import type { TReturnListHandle } from 'src/components/ReturnList/types'
import type { IListReason, IListSite, IPropsRegisterTransferInFormInputWithAdjustableExpiredDate } from 'src/types'

const ProcessProductFormWithDropdownExpiredDate: React.FC = () => {
  /* Refs */
  const basketComponentRef = useRef(null)
  const returnListRef = useRef<TReturnListHandle>(null)

  /* Mutations */
  const {
    mutate: registerTransferIn,
    isLoading: isRegisteringTransferIn,
    isSuccess: isSuccessRegisterTransferIn
  } = useRegisterTransferIn()
  const { mutateAsync: fetchQrCode, data: inventoryQr } = useGetInventoryQr()
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const { transferOutId, transferInDetail, selectedProduct, setSelectedProduct } = useTransferInContext()

  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  /* Variables */
  const isSubmitted = !!selectedProduct?.transferInInventoryId
  const isReaccept = !!selectedProduct?.reaccept
  const isNoQuantityReceived = (selectedProduct?.qtyReceived ?? 0) === 0

  const useFormMethods = useForm<IPropsRegisterTransferInFormInputWithAdjustableExpiredDate>({
    defaultValues: {
      receiving:
        isSubmitted && !isReaccept && isNoQuantityReceived
          ? []
          : [
              {
                isReaccepted: false,
                isSubmitted: false,
                expiredDate: null,
                qtyBucket: '',
                qtyReceived: '',
                documents: []
              }
            ],
      returnList: []
    }
  })

  const {
    setValue,
    handleSubmit,
    formState: { isDirty }
  } = useFormMethods

  /* States */
  const [remainingItemQtyToReaccept, setRemainingItemQtyToReaccept] = useState(0)
  const [isReacceptQuantityWarningModalOpen, setIsReacceptQuantityWarningModalOpen] = useState(false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [transferInInventoryId, setTransferInInventoryId] = useState(selectedProduct?.transferInInventoryId || '')
  const [isDirtyFormModalOpen, setIsDirtyFormModalOpen] = useState(false)
  const [isPrintLabelModalOpen, setIsPrintLabelModalOpen] = useState(false)
  const [isQuantityWarnModalOpen, setIsQuantityWarnModalOpen] = useState(false)

  /* Queries */
  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList

  const {
    data: inventoryDetail,
    isSuccess: isSuccessGetInventoryDetail,
    refetch: refetchInventoryDetail
  } = useGetDetailInventoryTransferIn({
    transferInInventoryId
  })

  /* Functions */
  const toggleDirtyFormModal = () => setIsDirtyFormModalOpen(prev => !prev)
  const togglePrintLabelModal = () => setIsPrintLabelModalOpen(prev => !prev)
  const toggleQuantityModal = () => setIsQuantityWarnModalOpen(prev => !prev)

  const showConfirmationOrWarningModal = (formValues: IPropsRegisterTransferInFormInputWithAdjustableExpiredDate) => {
    let totalQuantitySubmitted = 0

    const totalReceivedQuantity = formValues.receiving.reduce((total, tempData) => {
      if (!tempData.isSubmitted) return total
      if (isReaccept && !tempData.isReaccepted) return total
      return total + Number(tempData.qtyReceived)
    }, 0)
    const totalReturnQuantity = formValues.returnList?.reduce((total, list) => total + Number(list.qty), 0) ?? 0
    totalQuantitySubmitted = isReaccept ? totalReceivedQuantity : totalReceivedQuantity + totalReturnQuantity

    const isQtyValid = isReaccept
      ? selectedProduct.qtyOutstanding === totalQuantitySubmitted
      : totalQuantitySubmitted <= Number(selectedProduct?.qtyShipped)

    if (!isQtyValid) {
      if (isReaccept) {
        setRemainingItemQtyToReaccept(numbro(selectedProduct.qtyOutstanding).subtract(totalQuantitySubmitted).value())
        setIsReacceptQuantityWarningModalOpen(true)
        return
      } else {
        return toggleQuantityModal()
      }
    }

    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = async (formValues: IPropsRegisterTransferInFormInputWithAdjustableExpiredDate) => {
    let totalReceivedQuantity = 0
    let totalBucketQuantity = 0
    let totalReturnQuantity = 0
    let qtyNotReceived = 0
    let returnList: any[] = []

    if (selectedProduct?.reaccept) {
      formValues.receiving.forEach(tempData => {
        if (!tempData.isSubmitted) return
        totalBucketQuantity += isWarehouse ? Number(tempData.qtyBucket) : 0
        if (!tempData.isReaccepted) return
        totalReceivedQuantity += Number(tempData.qtyReceived)
      })
    } else {
      formValues.receiving.forEach(tempData => {
        if (!tempData.isSubmitted) return

        totalReceivedQuantity += Number(tempData.qtyReceived)
        totalBucketQuantity += isWarehouse ? Number(tempData.qtyBucket) : 0
      })
    }

    formValues.returnList?.forEach(returnData => {
      totalReturnQuantity += Number(returnData.qty)
    })

    if (selectedProduct?.reaccept) {
      qtyNotReceived = Number(selectedProduct?.qtyOutstanding) - totalReceivedQuantity
    } else {
      qtyNotReceived = Number(selectedProduct?.qtyShipped) - totalReceivedQuantity - totalReturnQuantity
    }

    if (formValues.returnList.length && !selectedProduct?.reaccept) {
      returnList = await Promise.all(
        formValues.returnList.map(async list => {
          const responses = await uploadAll({ documents: list.documents, uploadFunc: uploadImage })
          if (!responses) return Promise.reject('Error Uploading Files')
          return {
            expiredDate: list.expiredDate,
            reason: String(list.reason?.name),
            qty: Number(list.qty),
            documents: responses
          }
        })
      )
    }
    if (!returnList) return Promise.reject('Error Uploading Files')
    registerTransferIn(
      {
        ...(selectedProduct?.productId ? { productId: selectedProduct.productId } : {}),
        productInventoryId: selectedProduct?.productInventoryId ?? '',
        expiredDate: selectedProduct?.expiredDate ?? '',
        sites: selectedSite?.sitesCode,
        transferInInventoryId: transferInInventoryId || null,
        transferOutId: transferOutId,
        masterProductId: selectedProduct?.masterProductId as number,
        qtyBucket: totalBucketQuantity,
        qtyReceived: totalReceivedQuantity,
        qtyNotReceived,
        documents: [],
        returnList
      },
      {
        onSuccess: response => {
          if (response) {
            setSelectedProduct((prev: any) => ({
              ...prev,
              transferInInventoryId: response.data.transferInInventoryId,
              reaccept: false
            }))
            setIsSubmitConfirmationModalOpen(false)
            if (selectedProduct?.reaccept) {
              refetchInventoryDetail()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Successfully Reaccepted'
                })
              )
            } else {
              setTransferInInventoryId(response.data.transferInInventoryId)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Successfully Registered'
                })
              )
            }
          }
        }
      }
    )
  }

  const onPrintButtonClick = async () => {
    try {
      await fetchQrCode(transferInInventoryId)
      setTimeout(handleBasketPrint, 1000)
    } catch (err) {}
  }

  /* Variables */
  const isWarehouse = transferInDetail?.persona === 'WAREHOUSE'
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  /* Effects */
  useEffect(() => {
    if (isSuccessGetInventoryDetail) {
      ;(async () => {
        let returnList: any[] = []
        if (inventoryDetail.data.returnList?.length) {
          returnList = await Promise.all(
            inventoryDetail.data.returnList.map(async list => {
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
                reason: reasonList?.reasons.find(reason => reason.name === list.reason) as IListReason,
                expiredDate: list.expiredDate || '',
                qty: list.qtyReturn,
                documents: imageResponses
              }
            })
          )
        }
        if (!returnList) return Promise.reject('Error Getting Files')

        setValue('returnList', returnList)
      })()
    }
  }, [
    setValue,
    getImageUrl,
    transferInInventoryId,
    inventoryDetail,
    isSuccessGetInventoryDetail,
    reasonList,
    selectedProduct
  ])

  /* Render Functions */
  const renderReturnList = () => {
    if (transferInInventoryId && !selectedProduct?.reaccept && !inventoryDetail?.data.returnList?.length) {
      return null
    }

    return (
      <Box
        sx={{
          backgroundColor: '#F2F3F4',
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: 'divider',
          borderRadius: '10px',
          overflow: 'hidden'
        }}
      >
        <CardHeader
          title='Return Item'
          sx={{
            backgroundColor: 'white',
            borderBottomWidth: 1,
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            mb: 5
          }}
          action={
            isSuccessRegisterTransferIn || selectedProduct?.transferInInventoryId ? undefined : (
              <Button
                variant='outlined'
                color='secondary'
                startIcon={<Add />}
                onClick={() => returnListRef.current?.addMoreReturnForm()}
              >
                Add More Return Item
              </Button>
            )
          }
        />
        <CardContent>
          <FormProvider {...useFormMethods}>
            <ReturnList
              useExpiredDateDatepicker
              ref={returnListRef}
              canManage={canManage}
              isSuccessRegisterTransferIn={isSuccessRegisterTransferIn}
              options={reasonList?.reasons ?? []}
              initialSelectedOptions={inventoryDetail?.data.returnList?.map(list => list.reason)}
            />
          </FormProvider>
        </CardContent>
      </Box>
    )
  }

  return (
    <>
      <Card>
        <CardHeader
          title={`Transfer In : ${transferInDetail?.data.transferRequestCode}`}
          sx={{
            borderBottomWidth: 1,
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            mb: 5
          }}
        />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 5 }}>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TR Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{transferInDetail?.data.transferRequestCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Item Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{selectedProduct?.productName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Shipped Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {selectedProduct?.qtyShipped == null ? '-' : formatNumber(selectedProduct.qtyShipped)}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Item Code</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{selectedProduct?.productCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>UOM</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{selectedProduct?.unitOfMeasure || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Unreceive Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {inventoryDetail?.data.qtyUnreceived == null
                    ? selectedProduct?.qtyNotReceived == null
                      ? '-'
                      : formatNumber(selectedProduct.qtyNotReceived)
                    : formatNumber(inventoryDetail.data.qtyUnreceived)}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{transferInDetail?.data.transferOutCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Outstanding Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {inventoryDetail?.data.qtyOutstanding == null && selectedProduct?.qtyOutstanding == null
                    ? '-'
                    : formatNumber(Number(inventoryDetail?.data.qtyOutstanding ?? selectedProduct?.qtyOutstanding))}
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={5}>
            <Grid item xs={12}>
              <Typography variant='h6'>Receive Data</Typography>
            </Grid>
            <Grid item xs={12}>
              <FormProvider {...useFormMethods}>
                <TableItemList />
              </FormProvider>
            </Grid>
            <Grid item xs={12}>
              {renderReturnList()}
            </Grid>
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end', gap: 4 }}>
          <Button
            size='large'
            variant='outlined'
            color='primary'
            sx={{ mr: 'auto' }}
            onClick={() =>
              isDirty && !isSuccessRegisterTransferIn && !selectedProduct?.transferInInventoryId
                ? toggleDirtyFormModal()
                : setSelectedProduct(null)
            }
          >
            Back
          </Button>
          {!canManage || (selectedProduct?.transferInInventoryId && !selectedProduct?.reaccept) ? null : (
            <LoadingButton
              size='large'
              variant='contained'
              loading={isRegisteringTransferIn || isUploadingImage}
              disabled={!isDirty || isSuccessRegisterTransferIn}
              onClick={handleSubmit(showConfirmationOrWarningModal)}
            >
              Submit
            </LoadingButton>
          )}
        </CardActions>
        <BasketComponentToPrint
          ref={basketComponentRef}
          data={{
            ...(selectedProduct ? selectedProduct : {}),
            ...(inventoryDetail ? inventoryDetail.data : {}),
            basketQrCode: inventoryQr?.data.qrCode || '',
            basketCode: inventoryQr?.data.basketCode || ''
          }}
        />
        <DirtyFormModal
          open={isDirtyFormModalOpen}
          onClose={toggleDirtyFormModal}
          onConfirmButtonClick={() => setSelectedProduct(null)}
        />
        <PrintLabelModal
          open={isPrintLabelModalOpen}
          onClose={togglePrintLabelModal}
          onConfirmButtonClick={() => {
            togglePrintLabelModal()
            onPrintButtonClick()
          }}
        />
      </Card>

      <QuantityWarnModal
        open={isQuantityWarnModalOpen}
        onClose={toggleQuantityModal}
        onConfirmButtonClick={toggleQuantityModal}
      />
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={isRegisteringTransferIn || isUploadingImage}
        isConfirmButtonDisabled={isSuccessRegisterTransferIn}
        onConfirmButtonClick={handleSubmit(onSubmit)}
      />
      <ReacceptQuantityWarningModal
        qty={remainingItemQtyToReaccept}
        open={isReacceptQuantityWarningModalOpen}
        onClose={() => setIsReacceptQuantityWarningModalOpen(false)}
        onConfirmButtonClick={() => setIsReacceptQuantityWarningModalOpen(false)}
      />
    </>
  )
}

export default ProcessProductFormWithDropdownExpiredDate
