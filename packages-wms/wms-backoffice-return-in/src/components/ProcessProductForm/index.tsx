/* React Imports */
import React, { useContext, useRef, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardActions,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Divider
} from '@mui/material'

/* Icon Imports */
import { PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { NumericFormat } from 'react-number-format'
import { LoadingButton } from '@mui/lab'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useReactToPrint } from 'react-to-print'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { formatNumber, srcToFile, uploadAll } from 'src/utils'
import { DirtyFormModal, BasketComponentToPrint, Webcam, SubmitConfirmationModal } from 'src/components'
import {
  useGetDetailInventoryReturnIn,
  useGetImageUrl,
  useGetInventoryQr,
  useImageUploader,
  useReturnInContext,
  useRegisterReturnIn
} from 'src/hooks'

/* Type Imports */
import type { IListSite, IPropsRegisterReturnInFormInput } from 'src/types'

const ProcessProductForm: React.FC = () => {
  /* Refs */
  const basketComponentRef = useRef(null)

  /* Mutations */
  const {
    mutate: registerReturnIn,
    isLoading: isRegisteringReturnIn,
    isSuccess: isSuccessRegisterReturnIn
  } = useRegisterReturnIn()
  const {
    data: inventoryDetail,
    mutateAsync: getInventoryDetail,
    isLoading: isGettingInventoryDetail
  } = useGetDetailInventoryReturnIn()
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const { transferReturnId, returnInDetail, selectedProduct, setSelectedProduct } = useReturnInContext()

  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => window.focus()
  })
  const {
    control,
    setValue,
    handleSubmit,
    formState: { isDirty, errors }
  } = useForm<IPropsRegisterReturnInFormInput>({
    defaultValues: {
      qtyBucket: '',
      qtyReceived: '',
      qtyNotReceived: 0,
      documents: []
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'documents',
    rules: { required: true, minLength: 1 }
  })

  /* States */
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [transferReturnInventoryId, setTransferReturnInventoryId] = useState(
    selectedProduct?.transferReturnInventoryId || ''
  )
  const [isDirtyFormModalOpen, setIsDirtyFormModalOpen] = useState(false)

  /* Functions */
  const toggleDirtyFormModal = () => setIsDirtyFormModalOpen(prev => !prev)

  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `RETURNIN_${returnInDetail?.data.transferReturnCode}_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: '' })
  }

  const showConfirmationModal = () => {
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = async (data: IPropsRegisterReturnInFormInput) => {
    const responses = await uploadAll({ documents: data.documents, uploadFunc: uploadImage })
    if (!responses) return Promise.reject('Error Uploading Files')

    registerReturnIn(
      {
        sites: selectedSite?.sitesCode,
        transferInInventoryId: selectedProduct?.transferInInventoryId as string,
        transferReturnId,
        productInventoryId: selectedProduct?.productInventoryId as string,
        masterProductId: selectedProduct?.masterProductId as number,
        qtyBucket: isWarehouse ? (data.qtyBucket as number) : 0,
        qtyReceived: data.qtyReceived as number,
        qtyNotReceived: (selectedProduct?.qtyReturn as number) - (data.qtyReceived as number),
        documents: responses
      },
      {
        onSuccess: response => {
          if (response) {
            setTransferReturnInventoryId(response.data.transferReturnInventoryId)
            setIsSubmitConfirmationModalOpen(false)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Return In Successfully Registered'
              })
            )
          }
        }
      }
    )
  }

  /* Effects */
  useEffect(() => {
    if (transferReturnInventoryId && !isGettingInventoryDetail && !inventoryDetail) {
      ;(async () => {
        const response = await getInventoryDetail(transferReturnInventoryId)
        if (response) {
          const result = await Promise.all(
            response.data.documents.map(async document => {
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
          if (!result) return Promise.reject('Error Getting Files')

          setValue('qtyReceived', response.data.qtyReceived)
          setValue('qtyBucket', response.data.qtyBasket ?? 0)
          setValue('documents', result)
        }
      })()
    }
  }, [
    dispatch,
    setValue,
    getInventoryDetail,
    getImageUrl,
    transferReturnInventoryId,
    isGettingInventoryDetail,
    inventoryDetail
  ])

  /* Variables */
  const isOriginMaintainExpiredDate = !!returnInDetail?.data.originMasterWarehouse.isMaintainExpiredDate
  const isDestinationMaintainExpiredDate = !!returnInDetail?.data.destinationMasterWarehouse.isMaintainExpiredDate
  const isWarehouse = returnInDetail?.persona === 'WAREHOUSE'
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  /* Queries */
  const dataInventoryQr = useGetInventoryQr({ transferReturnInventoryId: isWarehouse ? transferReturnInventoryId : '' })
  const { data: inventoryQr } = dataInventoryQr

  return (
    <Card>
      <CardHeader
        title='Return In Process'
        sx={{
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'divider',
          mb: 5
        }}
      />
      <CardContent
        sx={{
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'divider',
          mb: 5
        }}
      >
        <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Return Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{returnInDetail?.data.transferReturnCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>UOM</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{selectedProduct?.unitOfMeasure || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Reason</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{selectedProduct?.reason || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Item Code</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{selectedProduct?.productCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Item Name</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{selectedProduct?.productName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Return Qty</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {selectedProduct?.qtyReturn == null ? '-' : formatNumber(selectedProduct.qtyReturn)}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Grid container spacing={5}>
          <Grid item xs={12}>
            <Typography variant='h6'>Add Data</Typography>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ p: 5, borderWidth: '2px', borderStyle: 'solid', borderColor: 'divider', borderRadius: '10px' }}>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <Webcam
                    imageSrcs={fields.map(field => field.src)}
                    onCapture={handlePhotoCapture}
                    onDelete={idx => remove(idx)}
                    multiple={false}
                    disabled={Boolean(
                      !canManage || isSuccessRegisterReturnIn || selectedProduct?.transferReturnInventoryId
                    )}
                  />
                  {errors?.documents ? (
                    <Typography fontSize='small' color='error'>
                      Please upload an image
                    </Typography>
                  ) : null}
                </Grid>
                <Grid item xs={12} md>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Controller
                      control={control}
                      name='qtyReceived'
                      defaultValue=''
                      rules={{
                        required: 'This is required',
                        max: {
                          value: selectedProduct?.qtyReturn ?? 0,
                          message: 'Cannot exceed return qty'
                        },
                        validate: (val?: string | number) => (val ? Number(val) > 0 : false)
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
                            isSuccessRegisterReturnIn ||
                            Boolean(selectedProduct?.transferReturnInventoryId)
                          }
                          onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                          error={!!errors.qtyReceived}
                          helperText={
                            errors.qtyReceived?.type === 'validate'
                              ? 'Value must be greater than zero'
                              : errors.qtyReceived?.message
                          }
                          {...(selectedProduct
                            ? {
                                InputProps: {
                                  endAdornment: (
                                    <InputAdornment position='end'>
                                      {selectedProduct.unitOfMeasure || '-'}
                                    </InputAdornment>
                                  )
                                }
                              }
                            : {})}
                        />
                      )}
                    />
                  </Box>
                </Grid>
                {isOriginMaintainExpiredDate && isDestinationMaintainExpiredDate ? (
                  <Grid item xs={12} md>
                    <TextField
                      fullWidth
                      disabled
                      label='Expired Date'
                      value={
                        selectedProduct?.expiredDate && selectedProduct.expiredDate !== '-'
                          ? dayjs(selectedProduct.expiredDate).format('DD MMM YYYY')
                          : '-'
                      }
                    />
                  </Grid>
                ) : null}
                {isWarehouse ? (
                  <Grid item xs={12} md>
                    <Controller
                      control={control}
                      name='qtyBucket'
                      defaultValue=''
                      rules={{
                        required: {
                          value: isWarehouse,
                          message: 'This is required'
                        },
                        validate: (val?: string | number) => (val ? Number(val) > 0 : false)
                      }}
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
                            isSuccessRegisterReturnIn ||
                            Boolean(selectedProduct?.transferReturnInventoryId)
                          }
                          onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                          error={Boolean(errors?.qtyBucket)}
                          helperText={
                            errors.qtyBucket?.type === 'validate'
                              ? 'Value must be greater than zero'
                              : errors.qtyBucket?.message
                          }
                        />
                      )}
                    />
                  </Grid>
                ) : null}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end', gap: 3 }}>
        <Button
          size='large'
          variant='outlined'
          sx={{ marginRight: 'auto' }}
          onClick={() => (isDirty && !isSuccessRegisterReturnIn ? toggleDirtyFormModal() : setSelectedProduct(null))}
        >
          Back
        </Button>
        {!canManage || selectedProduct?.transferReturnInventoryId ? null : (
          <LoadingButton
            size='large'
            variant='contained'
            loading={isRegisteringReturnIn || isUploadingImage}
            disabled={isSuccessRegisterReturnIn}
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
              disabled={!transferReturnInventoryId && !inventoryQr && !inventoryDetail}
              onClick={handleBasketPrint}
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
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={isRegisteringReturnIn || isUploadingImage}
        isConfirmButtonDisabled={isSuccessRegisterReturnIn}
        onConfirmButtonClick={handleSubmit(onSubmit)}
      />
    </Card>
  )
}

export default ProcessProductForm
