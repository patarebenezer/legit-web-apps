/** React Imports */
import React, { useMemo, useEffect, useCallback, useState } from 'react'

/** MUI Imports */
import {
  Dialog,
  DialogTitle,
  IconButton,
  DialogActions,
  Button,
  Stack,
  SxProps,
  DialogContent,
  Grid,
  Box,
  Typography,
  TextField
} from '@mui/material'
import { Close, PrintOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/** Third Party Imoprts */
import { NumericFormat } from 'react-number-format'
import { useFormContext, Controller } from 'react-hook-form'

/** Custom Imports */
import { ReturnList } from 'src/components'
import { useGetListReason, useGetImageUrl } from 'src/hooks'
import { IForm, ITypeProductList, ITypeDetailProduct, IListReason } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  onClickOk: (_data: IForm) => void
  selectedProuct: ITypeProductList | null
  loadingSubmit: boolean
  detailProductApi: ITypeDetailProduct | null
}

export function ModalReturn(props: IProps) {
  const { openModal, toggle, onClickOk, selectedProuct, loadingSubmit, detailProductApi } = props

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sx: SxProps = {
    '& .MuiDialog-container': {
      justifyContent: 'flex-end'
    }
  }

  /** State */
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  /** Stores */
  const {
    getValues,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    clearErrors
  } = useFormContext()

  /** Queries */
  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList

  /** Mutations */
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /** Selection Options */
  const onSelectOption = (value: string) => setSelectedOptions(prev => [...prev, value])
  const onUnselectOption = (value?: string) =>
    value && setSelectedOptions(prev => prev.filter(option => option !== value))

  /** Side Effects */
  useEffect(() => {
    if (detailProductApi) {
      ;(async () => {
        const result = await Promise.all(
          detailProductApi?.salesOrderReturnInventoryList?.map(async el => {
            const inventoryList = await Promise.all(
              el.salesOrderReturnInventoryReturnList.map(async list => {
                const imageResponses = await Promise.all(
                  list.salesOrderReturnInventoryReturnDocumentList.map(async document => {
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
                onSelectOption(
                  reasonList?.reasons
                    .find(reason => reason.name === list.returnCategory)
                    ?.name.toUpperCase()
                    .replace(/\s/gi, '_') || ''
                )
                return {
                  reason: reasonList?.reasons.find(reason => reason.name === list.returnCategory) as IListReason,
                  qty: Number(list.qty),
                  isDoneSubmit: true,
                  expiredDate: list.expiredDate,
                  documents: imageResponses
                }
              })
            )

            return {
              date: el.date,
              qtyBasket: el.qtyBasket,
              salesOrderReturnInventoryReturnList: inventoryList
            }
          })
        )
        if (!result) return Promise.reject('Error Getting Files')

        setValue('qtyBasket', detailProductApi?.qtyBasket)
        setValue('returnList', result)
      })()
    }
  }, [clearErrors, detailProductApi, getImageUrl, reasonList?.reasons, setValue])

  /** Functions */
  const onResetAllState = useCallback(() => {
    setValue('returnList', [{ reason: null, qty: null, isDoneSubmit: false }])
    setValue('qtyBasket', null)
    clearErrors()
  }, [clearErrors, setValue])

  const availableOptions = reasonList?.reasons.filter(
    option => !selectedOptions.includes(option.name.toUpperCase().replace(/\s/gi, '_'))
  )

  const renderMain = useMemo(() => {
    return (
      <Stack>
        <Dialog
          open={openModal}
          onClose={() => {
            toggle()
            onResetAllState()
          }}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
          maxWidth='md'
          sx={sx}
        >
          <DialogTitle sx={{ m: 2, p: 2 }}>
            {'Return Item'}
            {toggle ? (
              <IconButton
                aria-label='close'
                onClick={() => {
                  toggle()
                  onResetAllState()
                }}
                sx={{
                  position: 'absolute',
                  right: 8,
                  top: 8,
                  color: theme => theme.palette.grey[500]
                }}
              >
                <Close />
              </IconButton>
            ) : null}

            <Grid container columnSpacing={2} rowSpacing={4} sx={{ my: 7 }}>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>So Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{getValues()?.soNumber?.salesOrderNumber || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='140px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>UOM</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProuct?.uOM || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Item Code</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProuct?.productCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='140px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Qty Pick & Pack</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProuct?.qtyPickAndPack || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Item Name</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProuct?.productName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={12}>
                <Typography variant='h6' my={3}>
                  History Return Items
                </Typography>
              </Grid>
            </Grid>
          </DialogTitle>
          <DialogContent sx={{ backgroundColor: '#F2F3F4' }}>
            <Box sx={{ borderRadius: '10px', p: 2, mx: 3, backgroundColor: '#F2F3F4' }}>
              <ReturnList
                disablEdButtonRemove={Boolean(detailProductApi)}
                detailProductApi={detailProductApi}
                onSelectOption={onSelectOption}
                onUnselectOption={onUnselectOption}
                options={availableOptions ?? []}
              />
            </Box>
          </DialogContent>
          <DialogActions
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              mt: 5
            }}
          >
            <Controller
              control={control}
              name={'qtyBasket'}
              defaultValue={null}
              rules={{ required: true, validate: val => Number(val) > 0 }}
              render={({ field: { onChange, ...rest } }) => (
                <NumericFormat
                  {...rest}
                  label='Qty Basket'
                  fullWidth
                  className='form-control'
                  customInput={TextField}
                  thousandSeparator=','
                  allowNegative={false}
                  decimalScale={2}
                  onValueChange={({ floatValue }) => onChange(floatValue)}
                  error={Boolean(errors.qtyBasket)}
                  helperText={
                    errors.qtyBasket
                      ? errors.qtyBasket?.type === 'validate'
                        ? 'Value must be greater than zero'
                        : 'This is required'
                      : ''
                  }
                />
              )}
            />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                width: '100%',
                gap: 3,
                mt: 7
              }}
            >
              <LoadingButton
                fullWidth
                loading={loadingSubmit}
                size='large'
                color='primary'
                variant='contained'
                onClick={handleSubmit(data => onClickOk(data as IForm))}
              >
                Submit
              </LoadingButton>
              <Button
                size='large'
                startIcon={<PrintOutlined />}
                fullWidth
                color='secondary'
                variant='outlined'
                onClick={toggle}
                disabled
              >
                Print QRCode
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </Stack>
    )
  }, [
    openModal,
    sx,
    toggle,
    getValues,
    selectedProuct?.uOM,
    selectedProuct?.productCode,
    selectedProuct?.qtyPickAndPack,
    selectedProuct?.productName,
    detailProductApi,
    availableOptions,
    control,
    loadingSubmit,
    handleSubmit,
    onResetAllState,
    errors.qtyBasket,
    onClickOk
  ])

  return renderMain
}

export default ModalReturn
