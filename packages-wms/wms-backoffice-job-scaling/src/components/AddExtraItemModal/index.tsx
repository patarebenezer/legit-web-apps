/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import {
  Grid,
  Box,
  Typography,
  Dialog,
  DialogContent,
  DialogTitle,
  Autocomplete,
  TextField,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  styled,
  TableCell,
  tableCellClasses,
  TableBody,
  Button
} from '@mui/material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import numbro from 'numbro'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { LoadingButton } from '@mui/lab'
import { NumericFormat, numericFormatter } from 'react-number-format'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { useGetRecommendedProduct, useProductPickUp } from 'src/hooks'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import type { IListJobOrderMasterProduct, IListRecommendedProduct } from 'src/types'

interface IProps {
  open: boolean
  onClose: () => void
  jobScalingId: string | null
  availableProducts: Array<IListJobOrderMasterProduct & { availableExtraQty: number }>
  onSuccessPickProduct: () => void
}

interface IFormValues {
  productList: (IListRecommendedProduct<string | number | undefined> & { isExtra: boolean })[]
  product: (IListJobOrderMasterProduct & { availableExtraQty: number }) | null
  reason: string
  totalPicked: number
}

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { decimalScale: 5, thousandSeparator: ',', ...(configs ? configs : {}) })

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddExtraItemModal: React.FC<IProps> = props => {
  const { open, onClose, jobScalingId, availableProducts, onSuccessPickProduct } = props

  /* States */
  const [isSubmitting, setIsSubmitting] = useState(false)

  /* Hooks */
  const dispatch = useAppDispatch()

  const {
    control,
    register,
    unregister,
    getValues,
    setValue,
    clearErrors,
    watch,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormValues>({
    defaultValues: {
      product: null,
      productList: [],
      reason: '',
      totalPicked: 0
    }
  })

  const { fields } = useFieldArray({ control, name: 'productList' })

  const product = watch('product')

  /* Mutations */
  const {
    mutateAsync: pickUpProduct,
    isSuccess: isSuccessProductPickUp,
    reset: resetProductPickUp
  } = useProductPickUp()

  const {
    data: recommendedProductList,
    mutateAsync: getRecommendedProductList,
    isSuccess: isRecommendedProductListFetchingSuccess,
    reset: resetRecommendedProductList
  } = useGetRecommendedProduct()

  /* Functions */
  const onSubmitPickInventory = (data: IFormValues) => {
    setIsSubmitting(true)
    const productInventoryList: any[] = []
    for (let product of data.productList) {
      if (product.pickQty && Number(product.pickQty)) {
        productInventoryList.push({
          productInventoryId: product.productInventoryId,
          pickQty: format(Number(product.pickQty), { thousandSeparator: '', decimalSeparator: '.', decimalScale: 7 }),
          isExtra: product.isExtra,
          reason: data.reason || '-'
        })
      }
    }

    pickUpProduct(
      { jobScalingId: jobScalingId as string, productInventoryList },
      {
        onSuccess: response => {
          if (response) {
            setIsSubmitting(false)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Item successfully added'
              })
            )
            onSuccessPickProduct()
            onClose()
          }
        },
        onError: () => setIsSubmitting(false)
      }
    )
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='lg'
      fullWidth
      TransitionProps={{
        onExited: () => {
          reset()
          resetRecommendedProductList()
          resetProductPickUp()
          unregister('totalPicked')
        }
      }}
    >
      <DialogTitle align='center'>Add Extra</DialogTitle>
      <DialogContent>
        <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 2 }}>
          <Grid item xs={12}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Item Code</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{product?.productCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between' alignItems='center'>
                <Typography color='#4C4E64AD'>Item Name</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Box sx={{ flexGrow: 1, maxWidth: 400 }}>
                <Controller
                  control={control}
                  name='product'
                  defaultValue={null}
                  rules={{ required: 'This is required' }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      disablePortal
                      options={availableProducts}
                      getOptionLabel={options => options.productName || ''}
                      isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
                      onChange={async (_, value) => {
                        if (value) {
                          const response = await getRecommendedProductList({
                            jobOrderMasterProductId: value.jobOrderMasterProductId,
                            isExtra: true
                          })
                          const productListValue = response.data.jobOrderMasterProductList.map(product => ({
                            ...product,
                            unitOfMeasure: response.data.recipeUOM,
                            pickQty: '',
                            isExtra: true
                          }))
                          setValue('productList', productListValue)
                          unregister('totalPicked')
                          register('totalPicked', {
                            required: true,
                            validate: val => Number(val) > 0,
                            max: {
                              value: value.availableExtraQty,
                              message: `Total qty can't exceed request qty (${value.availableExtraQty} ${response.data.recipeUOM} left)`
                            }
                          })
                        } else {
                          resetRecommendedProductList()
                          setValue('productList', [])
                          unregister('totalPicked')
                        }
                        onChange(value)
                        setValue('totalPicked', 0)
                      }}
                      renderInput={params => <TextField {...params} size='small' fullWidth />}
                    />
                  )}
                />
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box minWidth='75px' display='flex' gap={2} justifyContent='space-between' alignItems='center'>
                <Typography color='#4C4E64AD'>Reason</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Box sx={{ flexGrow: 1, maxWidth: 400 }}>
                <Controller
                  control={control}
                  name='reason'
                  defaultValue=''
                  rules={{
                    maxLength: {
                      value: 100,
                      message: "Can't more than 100 characters"
                    }
                  }}
                  render={({ field, fieldState: { error } }) => {
                    return <TextField {...field} fullWidth size='small' error={!!error} helperText={error?.message} />
                  }}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
        {fields.length ? (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell>Item Code</StyledTableCell>
                  <StyledTableCell>Item Name</StyledTableCell>
                  <StyledTableCell align='center'>Qty SOH</StyledTableCell>
                  <StyledTableCell align='center'>Qty Pick</StyledTableCell>
                  <StyledTableCell align='center'>UOM</StyledTableCell>
                  <StyledTableCell>Expired Date</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {fields.map((field, index) => (
                  <TableRow key={field.id}>
                    <TableCell>{field.productCode}</TableCell>
                    <TableCell>{field.productName}</TableCell>
                    <TableCell align='center'>
                      {format(
                        numbro(field.soh)
                          .multiply(field.conversionValue)
                          .divide(recommendedProductList?.data.recipeConversionValue ?? 1)
                          .value()
                      )}
                    </TableCell>
                    <TableCell align='center' width={200}>
                      <Controller
                        control={control}
                        name={`productList.${index}.pickQty` as const}
                        defaultValue=''
                        rules={{
                          max: ((): { value: number; message: string } => {
                            const availableQty = numbro(field.soh)
                              .multiply(field.conversionValue)
                              .divide(recommendedProductList?.data.recipeConversionValue ?? 1)
                              .value()
                            if (availableQty > (product?.reqQty ?? 0)) {
                              return { value: product?.reqQty ?? 0, message: 'This field is not more than request QTY' }
                            }

                            return { value: availableQty, message: 'This field is not more than QTY SOH' }
                          })()
                        }}
                        render={({ field: { value, onChange, ...rest } }) => (
                          <NumericFormat
                            customInput={TextField}
                            {...rest}
                            value={value}
                            size='small'
                            error={!!errors.productList?.[index]?.pickQty || !!errors.totalPicked}
                            helperText={errors.productList?.[index]?.pickQty?.message || errors.totalPicked?.message}
                            thousandSeparator=','
                            allowNegative={false}
                            decimalScale={5}
                            onValueChange={({ floatValue }) => {
                              clearErrors('totalPicked')
                              setValue(
                                'totalPicked',
                                getValues('totalPicked') - ((value as number) || 0) + (floatValue || 0)
                              )
                              onChange(floatValue)
                            }}
                            fullWidth
                          />
                        )}
                      />
                    </TableCell>
                    <TableCell align='center'>{field.unitOfMeasure}</TableCell>
                    <TableCell>{field.expiredDate ? dayjs(field.expiredDate).format('DD MMM YYYY') : '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography sx={{ textAlign: 'center', fontStyle: 'italic', fontSize: 'large', mt: 5, py: 10 }}>
            {isRecommendedProductListFetchingSuccess && !recommendedProductList.data.jobOrderMasterProductList.length
              ? 'This item is out of stock.'
              : 'Select Product To See Details.'}
          </Typography>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
          <Button variant='outlined' onClick={onClose}>
            Cancel
          </Button>
          {fields.length ? (
            <LoadingButton
              variant='contained'
              loading={isSubmitting}
              disabled={isSuccessProductPickUp}
              onClick={handleSubmit(onSubmitPickInventory)}
            >
              Submit
            </LoadingButton>
          ) : null}
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default AddExtraItemModal
