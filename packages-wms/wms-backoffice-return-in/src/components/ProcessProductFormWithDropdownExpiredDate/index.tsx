/* React Imports */
import React, { useContext, useEffect, useState } from 'react'

/* MUI Imports */
import { Card, CardActions, CardHeader, CardContent, Grid, Box, Typography, Button } from '@mui/material'

/* MUI Imports */
import { Add } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { formatNumber, uploadAll } from 'src/utils'
import { useForm, useFieldArray, FormProvider } from 'react-hook-form'
import { DirtyFormModal, SubmitConfirmationModal, MultiReceivingForm } from 'src/components'
import {
  useGetImageUrl,
  useImageUploader,
  useReturnInContext,
  useRegisterReturnIn,
  useGetListTempSubmittedInventory,
  useGetListExpiredDate,
  useSaveTemp
} from 'src/hooks'

/* Type Imports */
import type { TRegisterReturnInFormInputWithAdjustableExpiredDate } from 'src/types'

const ProcessProductFormWithDropdownExpiredDate: React.FC = () => {
  /* Mutations */
  const { mutateAsync: saveTemp } = useSaveTemp()
  const {
    mutate: registerReturnIn,
    isLoading: isRegisteringReturnIn,
    isSuccess: isSuccessRegisterReturnIn
  } = useRegisterReturnIn()
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { transferReturnId, returnInDetail, selectedProduct, setSelectedProduct } = useReturnInContext()

  const useFormMethods = useForm<TRegisterReturnInFormInputWithAdjustableExpiredDate>({
    defaultValues: {
      receiving: [
        {
          qtyReceived: '',
          qtyBasket: '',
          expiredDate: null,
          documents: []
        }
      ]
    }
  })

  const {
    control,
    watch,
    reset,
    handleSubmit,
    formState: { isDirty }
  } = useFormMethods

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'receiving',
    rules: {
      required: true,
      minLength: 1
    }
  })

  const receivingList = watch('receiving')

  /* States */
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [isDirtyFormModalOpen, setIsDirtyFormModalOpen] = useState(false)

  /* Queries */
  const {
    data: submittedInventoryList,
    isSuccess: isSuccessFetchListSubmittedInventory,
    refetch: refetchListSubmittedInventory
  } = useGetListTempSubmittedInventory({
    transferInInventoryId: selectedProduct?.transferInInventoryId ?? '',
    transferReturnId
  })

  const { data: expiredDateList } = useGetListExpiredDate({
    transferInInventoryId: selectedProduct?.transferInInventoryId ?? ''
  })

  /* Functions */
  const toggleDirtyFormModal = () => setIsDirtyFormModalOpen(prev => !prev)

  const showConfirmationModal = () => {
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = async (formValues: TRegisterReturnInFormInputWithAdjustableExpiredDate) => {
    if (isFromMaintainToNotMaintain && !isWarehouse) {
      const formattedPayload = await Promise.all(
        formValues.receiving.map(async receivingData => {
          const documents = await uploadAll({ documents: receivingData.documents, uploadFunc: uploadImage })

          return {
            transferInInventoryId: selectedProduct?.transferInInventoryId ?? '',
            qtyBucket: Number(receivingData.qtyBasket),
            qtyReceived: Number(receivingData.qtyReceived),
            qtyNotReceived: 0,
            documents,
            masterProductId: Number(selectedProduct?.masterProductId),
            productInventoryId: selectedProduct?.isHasExpiredDate
              ? receivingData.expiredDate?.productInventoryId ?? ''
              : selectedProduct?.productInventoryId ?? '',
            transferReturnId: returnInDetail.data.transferReturnId
          }
        })
      )

      await saveTemp({
        tempList: formattedPayload
      })
    }

    let totalReceivedQty = 0
    let totalBasketQty = 0

    formValues.receiving.forEach(receivingData => {
      if (!receivingData.transferReturnInventoryTempId) return

      totalReceivedQty += Number(receivingData.qtyReceived)
      totalBasketQty += isWarehouse ? Number(receivingData.qtyBasket) : 0
    })

    registerReturnIn(
      {
        transferInInventoryId: selectedProduct?.transferInInventoryId as string,
        transferReturnId,
        productInventoryId: selectedProduct?.productInventoryId as string,
        masterProductId: selectedProduct?.masterProductId as number,
        qtyBucket: isWarehouse ? totalBasketQty : 0,
        qtyReceived: totalReceivedQty,
        qtyNotReceived: (selectedProduct?.qtyReturn as number) - totalReceivedQty,
        documents: []
      },
      {
        onSuccess: response => {
          if (response) {
            refetchListSubmittedInventory()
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

  /* Variables */
  const isWarehouse = returnInDetail?.persona === 'WAREHOUSE'
  const isSubmitted = isSuccessRegisterReturnIn || !!selectedProduct?.transferReturnInventoryId
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )
  const isOriginMaintainExpiredDate = !!returnInDetail?.data.originMasterWarehouse.isMaintainExpiredDate
  const isDestinationMaintainExpiredDate = !!returnInDetail?.data.destinationMasterWarehouse.isMaintainExpiredDate
  const isFromMaintainToNotMaintain = isOriginMaintainExpiredDate && !isDestinationMaintainExpiredDate

  const availableExpiredDateOptions =
    expiredDateList?.data.filter(expiredDate => {
      const isAlreadyAdded =
        receivingList?.find(receivingData => {
          return receivingData.expiredDate?.productInventoryId === expiredDate.productInventoryId
        }) ?? false

      return !isAlreadyAdded
    }) ?? []

  /* Effects */
  useEffect(() => {
    if (isSuccessFetchListSubmittedInventory) {
      ;(async () => {
        if (submittedInventoryList.data.length) {
          const formattedTempSubmittedInventoryList = await Promise.all(
            submittedInventoryList.data.map(async submittedData => {
              const documents = await Promise.all(
                submittedData.transferReturnInventoryDocument.map(async document => {
                  if (document.documentUrl.startsWith('https://')) {
                    return {
                      src: document.documentUrl,
                      file: null,
                      isAlreadyUploaded: true,
                      imageId: document.documentUrl
                    }
                  }
                  const imageResponse = await getImageUrl(document.documentUrl)
                  return {
                    src: imageResponse.data.data.link,
                    file: null,
                    isAlreadyUploaded: true,
                    imageId: document.documentUrl
                  }
                })
              )

              return {
                transferReturnInventoryTempId: submittedData.transferReturnInventoryTempId,
                productInventoryId: submittedData.productInventoryId,
                qtyReceived: submittedData.qtyReceived,
                qtyBasket: submittedData.qtyBucket || 0,
                expiredDate: {
                  productInventoryId: submittedData.productInventoryId,
                  expiredDate: submittedData.expiredDate
                },
                documents
              } as TRegisterReturnInFormInputWithAdjustableExpiredDate['receiving'][number]
            })
          )

          reset({ receiving: formattedTempSubmittedInventoryList })
        }
      })()
    }
  }, [getImageUrl, reset, isSuccessFetchListSubmittedInventory, submittedInventoryList])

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
          <FormProvider {...useFormMethods}>
            {fields.map((field, index) => {
              return (
                <Grid item xs={12}>
                  <MultiReceivingForm
                    key={field.id}
                    parentIndex={index}
                    disabled={!canManage || isSubmitted}
                    options={availableExpiredDateOptions}
                    showDeleteButton={fields.length > 1 && canManage && !isSubmitted}
                    onDeleteButtonClick={parentIndex => remove(parentIndex)}
                  />
                </Grid>
              )
            })}
          </FormProvider>
          {canManage && !isSubmitted ? (
            <Grid item xs={12}>
              <Button
                fullWidth
                variant='outlined'
                color='secondary'
                startIcon={<Add />}
                onClick={() => {
                  append({
                    qtyReceived: '',
                    qtyBasket: '',
                    expiredDate: null,
                    documents: []
                  })
                }}
              >
                Add Data
              </Button>
            </Grid>
          ) : null}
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
        {canManage && !isSubmitted ? (
          <LoadingButton
            size='large'
            variant='contained'
            loading={isRegisteringReturnIn || isUploadingImage}
            disabled={isSuccessRegisterReturnIn}
            onClick={handleSubmit(showConfirmationModal)}
          >
            Submit
          </LoadingButton>
        ) : null}
      </CardActions>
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

export default ProcessProductFormWithDropdownExpiredDate
