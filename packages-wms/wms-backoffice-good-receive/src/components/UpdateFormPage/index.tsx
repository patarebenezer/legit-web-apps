/* React Imports */
import React, { useContext, useRef, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Button,
  CircularProgress
} from '@mui/material'

/* Third Party Imports */
import get from 'lodash/get'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useReactToPrint } from 'react-to-print'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { NumericFormat } from 'react-number-format'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { srcToFile } from 'src/utils'
import {
  BasketComponentToPrint,
  DirtyFormModal,
  PrintLabelModal,
  SubmitConfirmationModal,
  Webcam
} from 'src/components'
import {
  useEditQuantityReceivedGoodsReceive,
  useGetDetailSubmittedForm,
  useGetImageUrl,
  useProductContext
} from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Type Imports */
import type { IProductList, IPropsRegisterGoodsReceiveFormInput } from 'src/types'

const UpdateFormPage: React.FC = () => {
  /* Refs */
  const basketComponentRef = useRef(null)

  /* States */
  const [formDefaultValues, setFormDefaultValues] = useState<IPropsRegisterGoodsReceiveFormInput>({
    expiredDate: '',
    qtyBucket: '',
    qtyReceived: '',
    documents: []
  })

  /* Mutations */
  const dataDetailSubmittedForm = useGetDetailSubmittedForm()
  const { data: detailSubmittedForm, mutateAsync: getDetailSubmittedForm } = dataDetailSubmittedForm

  const {
    mutate: editGoodsReceive,
    isLoading: isEditingGoodsReceive,
    isSuccess: isSuccessEditingGoodsReceive,
    reset: resetEditGoodsReceive
  } = useEditQuantityReceivedGoodsReceive()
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

  const useFormMethods = useForm<IPropsRegisterGoodsReceiveFormInput>({
    values: formDefaultValues
  })

  const {
    control,
    handleSubmit,
    formState: { isDirty, errors }
  } = useFormMethods

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'documents',
    rules: { required: true, minLength: 1 }
  })

  /* States */
  const [enableInitialLoading, setEnableInitialLoading] = useState(contextGRPOProductId ? true : false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [isOpenDatePicker, setOpenDatePicker] = useState(false)
  const [isDirtyFormModalOpen, setIsDirtyFormModalOpen] = useState(false)
  const [isPrintLabelModalOpen, setIsPrintLabelModalOpen] = useState(false)

  /* Functions */
  const toggleDirtyFormModal = () => setIsDirtyFormModalOpen(prev => !prev)

  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `GOODSRECEIVE_${purchaseOrderCode}_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj })
  }

  const onSubmit = async (data: IPropsRegisterGoodsReceiveFormInput) => {
    if (detailSubmittedForm) {
      editGoodsReceive(
        {
          gRPOProductId: contextGRPOProductId,
          payload: {
            purchaseOrderProductId: selectedProduct?.purchaseOrderProductId as string,
            productId: selectedProduct?.productId as number,
            diffQty: (data.qtyReceived as number) - detailSubmittedForm.data.qtyReceived
          }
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
    if (detailSubmittedForm) {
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
            qtyBucket: detailSubmittedForm.data.qtyBucket ?? 0,
            expiredDate: detailSubmittedForm.data.expiredDate ?? '',
            documents: responses
          })
          setEnableInitialLoading(false)
        })()
      }
    }
  }, [setEnableInitialLoading, getImageUrl, detailSubmittedForm])

  useEffect(() => {
    return () => contextSetGRPOProductId('')
  }, [contextSetGRPOProductId])

  /* Variables */
  const isWarehouse = persona === 'WAREHOUSE'
  const isGoodsReceiveClosed = purchaseOrderStatus === 'CLOSED'

  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  return enableInitialLoading ? (
    <Card>
      <CardContent sx={{ textAlign: 'center' }}>
        <CircularProgress size={50} />
      </CardContent>
    </Card>
  ) : (
    <>
      <Card>
        <CardHeader title='Edit Data' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{purchaseOrderCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>UOM</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{selectedProduct?.unitOfMeasure || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>GR Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{goodsReceiveCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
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
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Item Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{selectedProduct?.productName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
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
          <Box sx={{ mb: 4 }}>
            <Webcam
              imageSrcs={fields.map(field => field.src)}
              onCapture={handlePhotoCapture}
              onDelete={idx => remove(idx)}
              multiple={false}
              disabled={Boolean(detailSubmittedForm) || !canManage || isGoodsReceiveClosed}
            />
            {errors.documents ? (
              <Typography fontSize='small' color='error'>
                Please upload an image
              </Typography>
            ) : null}
          </Box>
          <Grid container spacing={4}>
            <Grid item xs={12} md={isWarehouse ? 12 : 6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Controller
                  control={control}
                  name='qtyReceived'
                  defaultValue=''
                  rules={{
                    required: 'This is required',
                    validate: {
                      moreThanZero: (val?: string | number) => (val ? Number(val) > 0 : false)
                    },
                    max: {
                      value: selectedProduct?.qtyOutstanding || 0,
                      message: 'Cannot exceed outstanding QTY '
                    },
                    min: {
                      value: detailSubmittedForm?.data.qtyReceived || 0,
                      message: "Can't less than existing receive"
                    }
                  }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      label='Receive'
                      fullWidth
                      customInput={TextField}
                      thousandSeparator=','
                      allowNegative={false}
                      decimalScale={2}
                      onValueChange={({ floatValue }) => onChange(floatValue)}
                      disabled={!canManage || isGoodsReceiveClosed}
                      error={Boolean(errors.qtyReceived)}
                      helperText={
                        errors.qtyReceived
                          ? errors.qtyReceived.type === 'moreThanZero'
                            ? 'Value must be greater than zero'
                            : errors.qtyReceived.message
                          : ''
                      }
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>{selectedProduct?.unitOfMeasure || '-'}</InputAdornment>
                        )
                      }}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                name='expiredDate'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      views={['day']}
                      open={isOpenDatePicker}
                      onOpen={() => setOpenDatePicker(true)}
                      onClose={() => setOpenDatePicker(false)}
                      label='Expired Date'
                      value={value ?? ''}
                      onChange={data => onChange(data ? dayjs(new Date(data)).format('YYYY-MM-DD') : data)}
                      inputFormat='DD MMM YYYY'
                      disableMaskedInput
                      disablePast
                      disabled={Boolean(detailSubmittedForm) || !canManage || isGoodsReceiveClosed}
                      renderInput={params => (
                        <TextField
                          {...params}
                          onMouseDown={e => {
                            setOpenDatePicker(true)
                            e.preventDefault()
                          }}
                          error={Boolean(get(errors, 'expiredDate', null))}
                          helperText={get(errors, 'expiredDate', null) ? 'Expired Date is required.' : ''}
                          fullWidth
                          onKeyPress={event => {
                            if (!/[]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                        />
                      )}
                    />
                  </LocalizationProvider>
                )}
              />
            </Grid>
            {isWarehouse ? (
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='qtyBucket'
                  defaultValue=''
                  rules={{ required: true, validate: val => Number(val) > 0 }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      label='Basket QTY'
                      fullWidth
                      customInput={TextField}
                      thousandSeparator=','
                      allowNegative={false}
                      decimalScale={2}
                      disabled={Boolean(detailSubmittedForm) || !canManage || isGoodsReceiveClosed}
                      onValueChange={({ floatValue }) => onChange(floatValue)}
                      error={Boolean(errors.qtyBucket)}
                      helperText={
                        errors.qtyBucket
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
          </Grid>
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
              loading={isEditingGoodsReceive}
              disabled={!isDirty}
              onClick={handleSubmit(() => setIsSubmitConfirmationModalOpen(true))}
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
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={isEditingGoodsReceive}
        isConfirmButtonDisabled={isSuccessEditingGoodsReceive}
        onConfirmButtonClick={handleSubmit(onSubmit)}
        onExited={() => isSuccessEditingGoodsReceive && resetEditGoodsReceive()}
      />
    </>
  )
}

export default UpdateFormPage
