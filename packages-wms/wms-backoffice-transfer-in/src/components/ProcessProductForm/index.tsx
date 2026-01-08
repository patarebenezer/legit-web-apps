/* */
/* React Imports */
import React, { useContext, useRef, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Divider,
  CardActions
} from '@mui/material'

/* Icon Imports */
import { Add, PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { NumericFormat } from 'react-number-format'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useReactToPrint } from 'react-to-print'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { formatNumber, srcToFile, uploadAll } from 'src/utils'
import { useForm, useFieldArray, Controller, FormProvider } from 'react-hook-form'
import {
  Webcam,
  DirtyFormModal,
  PrintLabelModal,
  BasketComponentToPrint,
  ReturnList,
  QuantityWarnModal,
  SubmitConfirmationModal
} from 'src/components'
import {
  useGetDetailInventoryTransferIn,
  useGetImageUrl,
  useGetInventoryQr,
  useGetListReason,
  useImageUploader,
  useTransferInContext,
  useRegisterTransferIn
} from 'src/hooks'

/* Type Imports */
import type { TReturnListHandle } from 'src/components/ReturnList/types'
import type { IListReason, IListSite, IPropsRegisterTransferInFormInput } from 'src/types'

const ProcessProductForm: React.FC = () => {
  /* Refs */
  const basketComponentRef = useRef(null)
  const returnListRef = useRef<TReturnListHandle>(null)

  /* Hooks */
  const { transferOutId, transferInDetail, selectedProduct, setSelectedProduct } = useTransferInContext()

  /* States */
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

  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  const useFormMethods = useForm<IPropsRegisterTransferInFormInput>({
    defaultValues: {
      qtyBucket: '',
      qtyReceived: '',
      documents: [],
      returnList: []
    }
  })

  const {
    control,
    setValue,
    handleSubmit,
    formState: { isDirty, errors }
  } = useFormMethods

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'documents',
    rules: { required: true, minLength: (inventoryDetail?.data.documents.length ?? 0) + 1 }
  })

  /* Functions */
  const toggleDirtyFormModal = () => setIsDirtyFormModalOpen(prev => !prev)
  const togglePrintLabelModal = () => setIsPrintLabelModalOpen(prev => !prev)
  const toggleQuantityModal = () => setIsQuantityWarnModalOpen(prev => !prev)

  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `TRANSFERIN_${transferInDetail?.data.transferRequestCode}_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null })
  }

  const showConfirmationModal = (data: IPropsRegisterTransferInFormInput) => {
    const totalReturned = data.returnList?.reduce((total, list) => total + (list.qty as number), 0) || 0
    const totalQuantitySubmitted = selectedProduct?.reaccept
      ? (data.qtyReceived as number)
      : (data.qtyReceived as number) + totalReturned

    const remainingItemQty = selectedProduct?.reaccept
      ? selectedProduct.qtyOutstanding ?? 0
      : selectedProduct?.qtyShipped ?? 0

    if (totalQuantitySubmitted > remainingItemQty) return toggleQuantityModal()

    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = async (data: IPropsRegisterTransferInFormInput) => {
    const totalReturned = data.returnList?.reduce((total, list) => total + (list.qty as number), 0) || 0

    const result = await Promise.all([
      uploadAll({ documents: data.documents, uploadFunc: uploadImage }),
      ...(data.returnList?.length && !selectedProduct?.reaccept
        ? [
            Promise.all(
              data.returnList.map(async list => {
                const responses = await uploadAll({ documents: list.documents, uploadFunc: uploadImage })
                if (!responses) return Promise.reject('Error Uploading Files')
                return {
                  reason: list.reason?.name as string,
                  expiredDate:
                    isDestinationMaintainExpiredDate && selectedProduct?.isHasExpiredDate
                      ? selectedProduct?.expiredDate || ''
                      : '',
                  qty: list.qty as number,
                  documents: responses
                }
              })
            )
          ]
        : [])
    ])
    if (!result) return Promise.reject('Error Uploading Files')

    registerTransferIn(
      {
        ...(selectedProduct?.productId ? { productId: selectedProduct.productId } : {}),
        productInventoryId: selectedProduct?.productInventoryId ?? '',
        expiredDate: isDestinationMaintainExpiredDate ? selectedProduct?.expiredDate ?? '' : '',
        sites: selectedSite?.sitesCode,
        transferInInventoryId: transferInInventoryId || null,
        transferOutId,
        masterProductId: selectedProduct?.masterProductId as number,
        qtyBucket: isWarehouse ? (data.qtyBucket as number) : 0,
        qtyReceived: data.qtyReceived as number,
        qtyNotReceived: selectedProduct?.reaccept
          ? (selectedProduct?.qtyOutstanding as number) - (data.qtyReceived as number)
          : (selectedProduct?.qtyShipped as number) - (data.qtyReceived as number) - totalReturned,
        documents: result[0],
        returnList: result[1] || []
      },
      {
        onSuccess: response => {
          if (response) {
            setSelectedProduct((prev: any) => ({
              ...prev,
              reaccept: false
            }))
            setIsSubmitConfirmationModalOpen(false)
            if (isWarehouse) togglePrintLabelModal()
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

  /* Effects */
  useEffect(() => {
    if (isSuccessGetInventoryDetail) {
      ;(async () => {
        const result = await Promise.all([
          Promise.all(
            inventoryDetail.data.documents.map(async document => {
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
          ),
          ...(inventoryDetail.data.returnList?.length
            ? [
                Promise.all(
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
              ]
            : [])
        ])
        if (!result) return Promise.reject('Error Getting Files')

        setValue('qtyReceived', selectedProduct?.reaccept ? '' : inventoryDetail.data.qtyReceived)
        setValue('qtyBucket', inventoryDetail.data.qtyBasket)
        setValue('documents', result[0])
        setValue('returnList', result[1])
      })()
    }
  }, [
    dispatch,
    setValue,
    getImageUrl,
    transferInInventoryId,
    inventoryDetail,
    reasonList,
    selectedProduct,
    isSuccessGetInventoryDetail
  ])

  /* Variables */
  const isWarehouse = transferInDetail?.persona === 'WAREHOUSE'
  const isReaccept = !!selectedProduct?.reaccept
  const isOriginMaintainExpiredDate = !!transferInDetail?.data.originMasterWarehouse.isMaintainExpiredDate
  const isDestinationMaintainExpiredDate = !!transferInDetail?.data.destinationMasterWarehouse.isMaintainExpiredDate
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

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
              ref={returnListRef}
              expiredDate={selectedProduct?.expiredDate}
              showExpiredDate={isOriginMaintainExpiredDate && isDestinationMaintainExpiredDate}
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
                  {inventoryDetail?.data.qtyUnreceived == null && selectedProduct?.qtyNotReceived == null
                    ? '-'
                    : formatNumber(Number(inventoryDetail?.data.qtyUnreceived ?? selectedProduct?.qtyNotReceived))}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{inventoryDetail?.data.transferOutCode || '-'}</Typography>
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
              <Typography sx={{ mb: 3 }}>Upload evidence</Typography>
              <Webcam
                max={(inventoryDetail?.data.documents.length ?? 0) + 1}
                imageSrcs={
                  fields.length
                    ? fields.map(field => ({ src: field.src || '', isDeleteable: !field.isAlreadyUploaded }))
                    : []
                }
                onCapture={handlePhotoCapture}
                onDelete={idx => remove(idx)}
                disabled={Boolean(
                  !canManage ||
                    isSuccessRegisterTransferIn ||
                    (selectedProduct?.transferInInventoryId && !selectedProduct?.reaccept)
                )}
              />
              {errors?.documents && !isSuccessRegisterTransferIn ? (
                <Typography fontSize='small' color='error'>
                  Please upload an image
                </Typography>
              ) : null}
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Controller
                  control={control}
                  name='qtyReceived'
                  defaultValue={undefined}
                  rules={{
                    required: 'This is required',
                    ...(isReaccept
                      ? {
                          min: {
                            value: selectedProduct.qtyOutstanding,
                            message: `Please receive all items (${formatNumber(
                              selectedProduct.qtyOutstanding
                            )} items left)`
                          },
                          max: {
                            value: selectedProduct.qtyOutstanding,
                            message: `Cannot exceed outstanding qty (${formatNumber(
                              selectedProduct.qtyOutstanding
                            )} items left)`
                          }
                        }
                      : {})
                  }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      label='Receive Qty'
                      fullWidth
                      customInput={TextField}
                      thousandSeparator=','
                      allowNegative={false}
                      decimalScale={2}
                      disabled={
                        !canManage ||
                        isSuccessRegisterTransferIn ||
                        (Boolean(selectedProduct?.transferInInventoryId) && !selectedProduct?.reaccept)
                      }
                      onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                      error={!!errors.qtyReceived}
                      helperText={errors.qtyReceived?.message}
                      {...(selectedProduct
                        ? {
                            InputProps: {
                              endAdornment: (
                                <InputAdornment position='end'>{selectedProduct.unitOfMeasure || '-'}</InputAdornment>
                              )
                            }
                          }
                        : {})}
                    />
                  )}
                />
              </Box>
            </Grid>
            {isWarehouse ? (
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='qtyBucket'
                  defaultValue={undefined}
                  rules={{ required: isWarehouse, validate: val => Number(val) > 0 }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      label='Basket Qty'
                      fullWidth
                      customInput={TextField}
                      thousandSeparator=','
                      allowNegative={false}
                      decimalScale={0}
                      disabled={
                        !canManage ||
                        isSuccessRegisterTransferIn ||
                        (Boolean(selectedProduct?.transferInInventoryId) && !selectedProduct?.reaccept)
                      }
                      onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                      error={Boolean(errors?.qtyBucket)}
                      helperText={
                        errors?.qtyBucket
                          ? errors.qtyBucket.type === 'validate'
                            ? 'Value must be greater than zero'
                            : 'This is required'
                          : ''
                      }
                    />
                  )}
                />
              </Grid>
            ) : null}
            {isOriginMaintainExpiredDate && isDestinationMaintainExpiredDate ? (
              <Grid item xs={12} md={6}>
                <TextField
                  disabled
                  fullWidth
                  label='Expired Date'
                  value={selectedProduct?.expiredDate ? dayjs(selectedProduct.expiredDate).format('DD MMM YYYY') : '-'}
                />
              </Grid>
            ) : null}
            <Grid item xs={12} md>
              <TextField
                disabled
                fullWidth
                label='Unit Price'
                value={selectedProduct?.unitPrice == null ? '-' : formatNumber(selectedProduct.unitPrice)}
                InputProps={
                  selectedProduct?.unitPrice == null
                    ? undefined
                    : {
                        startAdornment: <InputAdornment position='start'>Rp</InputAdornment>
                      }
                }
              />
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
              disabled={isSuccessRegisterTransferIn}
              onClick={handleSubmit(showConfirmationModal)}
            >
              Submit
            </LoadingButton>
          )}
          {isWarehouse ? (
            <>
              <Divider orientation='vertical' flexItem />
              <Button
                size='large'
                variant='outlined'
                startIcon={<PrintOutlined />}
                onClick={onPrintButtonClick}
                disabled={!transferInInventoryId && !inventoryQr && !inventoryDetail}
              >
                Print Basket
              </Button>
            </>
          ) : null}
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
        isReaccept={selectedProduct?.reaccept}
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
    </>
  )
}

export default ProcessProductForm
