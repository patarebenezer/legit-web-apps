/* React Imports */
import React, { useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Button,
  Grid,
  Box,
  Typography,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  tableCellClasses,
  styled,
  TextField,
  Breadcrumbs,
  Stack
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import numbro from 'numbro'
import { NumericFormat, numericFormatter } from 'react-number-format'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { useGetRecommendedProduct, useProductPickUp } from 'src/hooks'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import SubmitConfirmationModal from '../SubmitConfirmationModal'

interface IProps {
  jobScalingId: string
  selectedJobOrderMasterProductId: string
  setSelectedJobOrderMasterProductId: React.Dispatch<React.SetStateAction<string>>
}

interface IFormValues {
  productList: any[]
}

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { decimalScale: 5, thousandSeparator: ',', ...(configs ? configs : {}) })

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-scaling' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Link key='3' href='/wms/job-scaling' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Job Scalling</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Process Job Scalling
  </Typography>
]

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ProcessPage: React.FC<IProps> = props => {
  const { jobScalingId, selectedJobOrderMasterProductId, setSelectedJobOrderMasterProductId } = props

  /* Hooks */
  const dispatch = useAppDispatch()

  const {
    control,
    watch,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<IFormValues>({
    defaultValues: {
      productList: []
    },
    mode: 'all'
  })

  const productList = watch('productList')

  const { fields } = useFieldArray({ control, name: 'productList' })

  /* States */
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [reqQty, setReqQty] = useState(0)
  const [pickedQty, setPickedQty] = useState(0)
  const [outstandingQty, setOutstandingQty] = useState(0)

  /* Mutations */
  const pickProductMutation = useProductPickUp()

  const { data: recommendedProductList, mutateAsync: getRecommendedProductList } = useGetRecommendedProduct()

  /* Functions */
  const renderTotalPickedQty = () => {
    let total = 0
    getValues('productList').forEach(product => (total = numbro(total).add(product.totalPicked).value()))
    setPickedQty(
      numbro(recommendedProductList?.data.pickedQty || 0)
        .add(total)
        .value()
    )
    setOutstandingQty(
      numbro(recommendedProductList?.data.outstandingQty || 0)
        .subtract(total)
        .value()
    )
  }

  const showConfirmationModal = () => {
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmitPickInventory = (data: IFormValues) => {
    const productInventoryList: any[] = []
    for (let product of data.productList) {
      if (product.pickQty) {
        productInventoryList.push({
          productInventoryId: product.productInventoryId,
          pickQty: format(product.pickQty, { thousandSeparator: '', decimalSeparator: '.', decimalScale: 7 }),
          isExtra: product.isExtra
        })
      }
    }
    pickProductMutation.mutate(
      { jobScalingId, productInventoryList },
      {
        onSuccess: response => {
          if (response) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Item successfully added'
              })
            )
            setSelectedJobOrderMasterProductId('')
          }
        }
      }
    )
  }

  /* Effects */
  useEffect(() => {
    ;(async () => {
      try {
        const response = await getRecommendedProductList({
          jobOrderMasterProductId: selectedJobOrderMasterProductId,
          isExtra: false
        })
        setReqQty(response.data.reqQty)
        setPickedQty(response.data.pickedQty)
        setOutstandingQty(response.data.outstandingQty)

        const productListValue = response.data.jobOrderMasterProductList.map(product => ({
          ...product,
          totalPicked: 0,
          pickQty: 0,
          isExtra: false
        }))

        setValue('productList', productListValue)
      } catch (error) {}
    })()
  }, [setValue, getRecommendedProductList, selectedJobOrderMasterProductId])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Job Scaling Process' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 3 }}>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>JO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{recommendedProductList?.data.jobOrderCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Req Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Box sx={{ minWidth: 100, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography>{format(reqQty)}</Typography>
                  <Typography>{recommendedProductList?.data.recipeUOM || ''}</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Item Code</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{recommendedProductList?.data.productCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Qty Picked</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Box sx={{ minWidth: 100, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography>{format(pickedQty)}</Typography>
                  <Typography>{recommendedProductList?.data.recipeUOM || ''}</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Item Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{recommendedProductList?.data.productName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Qty Outstanding</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Box sx={{ minWidth: 100, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography>{format(outstandingQty)}</Typography>
                  <Typography>{recommendedProductList?.data.recipeUOM || ''}</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Material Code</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{recommendedProductList?.data.materialCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Material Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{recommendedProductList?.data.materialName || '-'}</Typography>
              </Box>
            </Grid>
          </Grid>
          <Typography variant='h6' sx={{ mb: 3 }}>
            Details
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell>Item Code</StyledTableCell>
                  <StyledTableCell>Item Name</StyledTableCell>
                  <StyledTableCell align='center'>Packing</StyledTableCell>
                  <StyledTableCell>Expired Date</StyledTableCell>
                  <StyledTableCell align='center'>Qty SOH</StyledTableCell>
                  <StyledTableCell align='center'>Qty Pick</StyledTableCell>
                  <StyledTableCell align='center'>UOM</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {fields.length ? (
                  fields.map((field, index) => (
                    <TableRow key={field.id}>
                      <TableCell>{field.productCode}</TableCell>
                      <TableCell>{field.productName}</TableCell>
                      <TableCell>{field.unitOfMeasure}</TableCell>
                      <TableCell>{field.expiredDate ? dayjs(field.expiredDate).format('DD MMM YYYY') : '-'}</TableCell>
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
                            min: 0,
                            max: numbro(field.soh)
                              .multiply(field.conversionValue)
                              .divide(recommendedProductList?.data.recipeConversionValue ?? 1)
                              .value()
                          }}
                          render={({ field: { onChange, ...rest } }) => (
                            <NumericFormat
                              customInput={TextField}
                              {...rest}
                              size='small'
                              error={Boolean(get(errors, `productList.${index}.pickQty`, null))}
                              helperText={
                                Boolean(get(errors, `productList.${index}.pickQty`, null))
                                  ? get(errors, `productList.${index}.pickQty.type`) === 'min'
                                    ? "Qty can't be negative"
                                    : 'This field is not more than QTY SOH'
                                  : null
                              }
                              thousandSeparator=','
                              allowNegative={false}
                              decimalScale={5}
                              onValueChange={({ floatValue }) => {
                                let value = floatValue
                                setValue(`productList.${index}.totalPicked`, Number(value) || 0)
                                renderTotalPickedQty()
                                onChange(value)
                              }}
                              fullWidth
                            />
                          )}
                        />
                      </TableCell>
                      <TableCell align='center'>{recommendedProductList?.data.recipeUOM || '-'}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7}>
                      <Typography align='center' fontStyle='italic'>
                        This item is out of stock.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          {pickedQty > reqQty && (
            <Typography color='error' align='right' mt={3}>
              Your quantity pick is more than request quantity.
            </Typography>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
            <Button variant='outlined' onClick={() => setSelectedJobOrderMasterProductId('')}>
              Cancel
            </Button>
            <LoadingButton
              variant='contained'
              loading={pickProductMutation.isLoading}
              disabled={
                !pickedQty ||
                pickedQty > reqQty ||
                !isValid ||
                productList?.every(product => Number(product.pickQty) === 0)
              }
              onClick={handleSubmit(showConfirmationModal)}
            >
              Submit
            </LoadingButton>
          </Box>
        </CardContent>
      </Card>
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={pickProductMutation.isLoading}
        isConfirmButtonDisabled={pickProductMutation.isSuccess}
        onConfirmButtonClick={handleSubmit(onSubmitPickInventory)}
      />
    </Stack>
  )
}

export default ProcessPage
