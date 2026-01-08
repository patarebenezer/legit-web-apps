/* React Imports */
import React, { FC, useCallback, useEffect, useState } from 'react'

/* MUI Imports */
import { CardHeader, Typography, CardContent, Grid, Box, Button, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'

/** Third Party Imoprts */
import { NumericFormat } from 'react-number-format'
import { useFormContext, Controller } from 'react-hook-form'

/** Custom Imports */
import { ReturnList, AccordionInformation } from 'src/components'
import { useGetListReason, useGetImageUrl } from 'src/hooks'
import { IForm, ITypeProductList, ITypeDetailProduct, IListReason, IFormattedAccordion } from 'src/types'

interface IProps {
  toggle: () => void
  onClickOk: (_data: IForm) => void
  selectedProuct: ITypeProductList | null
  loadingSubmit: boolean
  detailProductApi: ITypeDetailProduct | null
  soNumber: string
  selectedOptions: string[]
  setSelectedOptions: React.Dispatch<React.SetStateAction<string[]>>
}

const DetailPageReturn: FC<IProps> = props => {
  /** Params */
  const {
    toggle,
    onClickOk,
    selectedProuct,
    loadingSubmit,
    detailProductApi,
    soNumber,
    selectedOptions,
    setSelectedOptions
  } = props

  /** States */
  const [formattedProduct, setFormattedProduct] = useState<IFormattedAccordion[]>([])

  /** Stores */
  const {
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
              salesOrderReturnInventoryId: el.salesOrderReturnInventoryId,
              qtyBasket: el.qtyBasket,
              salesOrderReturnInventoryReturnList: inventoryList
            }
          })
        )
        if (!result) return Promise.reject('Error Getting Files')

        setFormattedProduct(result)
      })()
    }
  }, [detailProductApi, getImageUrl, reasonList?.reasons, setValue])

  /** Functions */
  const onResetAllState = useCallback(() => {
    setValue('returnList', [{ reason: null, qty: null, isDoneSubmit: false }])
    setValue('qtyBasket', null)
    clearErrors()
    toggle()
  }, [clearErrors, setValue, toggle])

  const availableOptions = reasonList?.reasons.filter(
    option => !selectedOptions.includes(option.name.toUpperCase().replace(/\s/gi, '_'))
  )

  /** Render Functions */
  const inputBasket = useCallback(
    () => (
      <Controller
        control={control}
        name={'qtyBasket'}
        defaultValue={null}
        rules={{ required: true, validate: val => Number(val) > 0 }}
        render={({ field: { onChange, value, ...rest } }) => {
          return (
            <NumericFormat
              {...rest}
              label='Qty Basket'
              fullWidth
              value={value || ''}
              className='form-control'
              customInput={TextField}
              thousandSeparator=','
              allowNegative={false}
              decimalScale={2}
              onValueChange={({ floatValue }) => {
                onChange(floatValue)
              }}
              error={Boolean(errors.qtyBasket)}
              helperText={
                errors.qtyBasket
                  ? errors.qtyBasket?.type === 'validate'
                    ? 'Value must be greater than zero'
                    : 'This is required'
                  : ''
              }
            />
          )
        }}
      />
    ),
    [control, errors.qtyBasket]
  )

  return (
    <React.Fragment>
      <CardHeader
        title='Item Details'
        action={
          <Button variant='outlined' color='primary' onClick={onResetAllState}>
            Back
          </Button>
        }
      />
      <CardContent>
        <Grid container columnSpacing={2} rowSpacing={4}>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>SO Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{soNumber || '-'}</Typography>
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
          {formattedProduct.length > 0 && (
            <Grid item xs={12} md={12}>
              <Typography variant='h6' my={3}>
                History Return Items
              </Typography>
              {formattedProduct && formattedProduct.map(el => <AccordionInformation data={el} />)}
            </Grid>
          )}
          <Grid item xs={12} md={12}>
            <Box sx={{ borderRadius: '10px', p: 5, backgroundColor: '#F2F3F4' }}>
              <ReturnList
                disablEdButtonRemove={Boolean(detailProductApi)}
                detailProductApi={detailProductApi}
                onSelectOption={onSelectOption}
                onUnselectOption={onUnselectOption}
                options={availableOptions ?? []}
              />
            </Box>
          </Grid>
          <Grid item xs={12} md={12}>
            {inputBasket()}
          </Grid>
          <Grid item xs={12} md={12}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                width: '100%',
                gap: 3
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
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </React.Fragment>
  )
}

export default DetailPageReturn
