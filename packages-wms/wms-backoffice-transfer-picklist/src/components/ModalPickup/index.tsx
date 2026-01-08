/* React Imports */
import React, { useState, useEffect, useCallback } from 'react'
/* Mui Imports */
import {
  Dialog,
  DialogTitle,
  Typography,
  DialogActions,
  Button,
  Box,
  DialogContent,
  Grid,
  TextField,
  IconButton,
  InputAdornment,
  Paper,
  Tooltip,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  tableCellClasses,
  styled
} from '@mui/material'
import { SearchOutlined } from '@mui/icons-material'
import CircularProgress from '@mui/material/CircularProgress'
import { LoadingButton } from '@mui/lab'

/* Third Party Imoprts */
import dayjs from 'dayjs'
import { NumericFormat } from 'react-number-format'
import { useForm } from 'react-hook-form'

/* Custom Imports */
import { useSearchProductOrQrcode, useGetSepcificRecommendationQty } from 'src/hooks'
import { IProductListSearchOrQrcode, ITypeQtyRecommendation } from 'src/types'
import { useAppSelector, useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { debounce } from 'lodash'
import * as Utils from '@backoffice/utils'
import dynamic from 'next/dynamic'
const QrReader = dynamic(() => import('../QrScanner'))

interface IProps {
  openModal: boolean
  toggle: () => void
  onPickup: (_val: any) => void
  transferPickListId: string
  warehouseId?: number
  isLoading: boolean
  isSubmit: boolean
}

interface IFormProduct {
  uniqueCode: string
  productList: IProductListSearchOrQrcode | null
}

type IPropsScan = { uniqueCode: string }

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

export function ModalPickup(props: IProps) {
  /* Route Params */
  const { openModal, toggle, onPickup, transferPickListId, warehouseId, isLoading, isSubmit } = props

  /* Hooks */
  const dispatch = useAppDispatch()
  const { selectedProduct } = useAppSelector(state => state.transferPicklist)

  /* State Hooks */
  const [uniqueCode, setUniqueCode] = useState<string>('')
  const [qtyPickInput, setQtyPickInput] = useState<number>(0)
  const [errorPickQty, setErrorQtyPick] = useState<boolean>(false)
  const [isSelected, setSelected] = useState<boolean>(false)
  const [isSameProductInventoryId, setSameProductInventoryId] = useState<boolean>(true)
  const [recommendationQty, setRecommendationQty] = useState<ITypeQtyRecommendation>({
    qtyAvailable: 0,
    qtyPicked: 0,
    qtyRequest: 0
  })

  /* Mutation */
  const { mutate: mutationSearchQr, isLoading: isLoadingSearchOrScan } = useSearchProductOrQrcode()
  const { mutate: mutationRecommendation } = useGetSepcificRecommendationQty()

  /* Stores */
  const { watch, setValue, reset, register, getValues } = useForm<IFormProduct>({
    defaultValues: {
      uniqueCode: ''
    }
  })

  /* Side Effects */
  useEffect(() => {
    setSameProductInventoryId(true)
    setSelected(false)
    setUniqueCode('')
    if (openModal) {
      setErrorQtyPick(false)
      setQtyPickInput(0)
      reset({
        uniqueCode: '',
        productList: null
      })
    }
  }, [openModal, reset])

  /* Functions */
  let listItem = [watch('productList')]

  const onPickUpClick = () => {
    let selectedProductArr = [selectedProduct]
    const payload = {
      inventoryList: selectedProductArr.map(el => ({
        productId: el.productId,
        productInventories: listItem.map(product => ({
          productInventoryId: product?.productInventoryId,
          qty: qtyPickInput
        }))
      }))
    }

    onPickup(payload)
  }

  const onScanSubmit = debounce((payload: IPropsScan) => {
    if (warehouseId != null) {
      mutationSearchQr(
        { basketCode: payload.uniqueCode, warehouseId },
        {
          onSuccess(data) {
            const scannedProductData = data?.data.data
            const isProductExpired =
              scannedProductData.expiredDate &&
              dayjs(scannedProductData?.expiredDate).isBefore(
                dayjs(selectedProduct.deliveryDate).add(4, 'days').startOf('day')
              )
            if (selectedProduct.productName !== scannedProductData.masterProductName) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Product must be the same as selected'
                })
              )
              setUniqueCode('')
              setSelected(false)
              return
            } else if (isProductExpired) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Product has been expired'
                })
              )
              setUniqueCode('')
              setSelected(false)
              return
            }
            if (selectedProduct.productInventoryId !== scannedProductData?.productInventoryId) {
              const payload = {
                transferPickListId: transferPickListId,
                productInventoryId: scannedProductData?.productInventoryId
              }
              setSameProductInventoryId(false)
              mutationRecommendation(payload, {
                onSuccess(data) {
                  if (data) {
                    setRecommendationQty(data.data)
                  }
                }
              })
            }
            setSelected(true)
            if (uniqueCode !== '') {
              setSelected(true)
            }
            setValue('productList', scannedProductData)
          }
        }
      )
    }
  }, 1000)

  const onDetected = useCallback(
    (data: string) => {
      if (data) {
        const payload = {
          uniqueCode: data
        }
        setUniqueCode(data)
        onScanSubmit(payload)
      }
    },
    [onScanSubmit]
  )

  const handleClick = useCallback(() => {
    const payload = {
      uniqueCode: getValues().uniqueCode
    }
    setUniqueCode(getValues().uniqueCode)
    onScanSubmit(payload)
  }, [getValues, onScanSubmit])

  return (
    <>
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='lg'>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h6' sx={{ marginTop: '2px' }}>
            Add Transfer Picklist
          </Typography>
        </DialogTitle>
        <Grid container spacing={5}>
          <DialogContent sx={{ padding: 10 }}>
            {!isSelected ? (
              <>
                <Grid item xs={12} sm={12}>
                  <Typography variant='body1' fontWeight={600} mb={3}>
                    Scan or Input QR-Code
                  </Typography>
                  <QrReader onDetected={onDetected} />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Unique Code'
                    fullWidth
                    placeholder='Enter Unique Code'
                    InputLabelProps={{
                      shrink: true
                    }}
                    {...register('uniqueCode', {
                      required: 'Unique Code is Required'
                    })}
                    onChange={e => {
                      e.target.value = e.target.value.toUpperCase()
                    }}
                    id='outlined-search'
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <Tooltip title='Search Product'>
                            <IconButton onClick={handleClick}>
                              {isLoadingSearchOrScan ? (
                                <CircularProgress color='inherit' size={20} />
                              ) : (
                                <SearchOutlined />
                              )}
                            </IconButton>
                          </Tooltip>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
              </>
            ) : (
              <Grid item xs={12}>
                <Grid item mb={6}>
                  <TableContainer component={Paper} sx={{ mb: 8 }}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <StyledTableCell>No</StyledTableCell>
                          <StyledTableCell>Item Code</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '200px ' }}>Item Name</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '200px' }}>Expired Date</StyledTableCell>
                          <StyledTableCell>Stock</StyledTableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>1</TableCell>
                          <TableCell>{watch('productList.productCode')}</TableCell>
                          <TableCell>{watch('productList.productName')}</TableCell>
                          <TableCell>
                            {watch('productList.expiredDate')
                              ? dayjs(watch('productList.expiredDate')).format('DD MMM YYYY')
                              : '-'}
                          </TableCell>
                          <TableCell>{watch('productList.qty')}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item>
                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <StyledTableCell>No</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '200px' }}>Item Code</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '200px' }}>Item Name</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '100px' }}>Req Qty</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '150px' }}>Picked Qty</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '150px' }}>Qty Available</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '150px' }}>Pick Qty</StyledTableCell>
                          <StyledTableCell sx={{ minWidth: '100px' }}>UOM</StyledTableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>1</TableCell>
                          <TableCell sx={{ maxWidth: '75px' }}>{selectedProduct.productCode}</TableCell>
                          <TableCell>{selectedProduct.productName}</TableCell>
                          <TableCell>
                            {isSameProductInventoryId ? selectedProduct.qtyRequest : recommendationQty.qtyRequest}
                          </TableCell>
                          <TableCell>
                            {isSameProductInventoryId ? selectedProduct.qtyPicked : recommendationQty.qtyPicked}
                          </TableCell>
                          <TableCell>
                            {isSameProductInventoryId ? selectedProduct.qtyAvailable : recommendationQty.qtyAvailable}
                          </TableCell>
                          <TableCell sx={{ maxWidth: '50px' }}>
                            <NumericFormat
                              onValueChange={({ floatValue }) => {
                                setQtyPickInput(floatValue as number)
                                if (
                                  (floatValue as number) >
                                  (isSameProductInventoryId
                                    ? selectedProduct.qtyAvailable
                                    : recommendationQty.qtyAvailable)
                                ) {
                                  setErrorQtyPick(true)
                                } else {
                                  setErrorQtyPick(false)
                                }
                              }}
                              value={qtyPickInput || 0}
                              size='small'
                              customInput={TextField}
                              inputProps={{
                                min: 1,
                                max: isSameProductInventoryId
                                  ? selectedProduct.qtyAvailable
                                  : recommendationQty.qtyAvailable
                              }}
                              fullWidth
                              error={errorPickQty}
                              helperText={errorPickQty ? 'Not more than Quantity Available' : ''}
                            />
                          </TableCell>
                          <TableCell>{selectedProduct.unitOfMeasure}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                  <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
                    <Box>
                      <Button variant='outlined' onClick={toggle}>
                        Cancel
                      </Button>
                    </Box>
                    <Box>
                      <LoadingButton
                        loading={isLoading}
                        variant='contained'
                        onClick={onPickUpClick}
                        disabled={qtyPickInput == 0 || errorPickQty || isSubmit}
                      >
                        Pick Up
                      </LoadingButton>
                    </Box>
                  </DialogActions>
                </Grid>
              </Grid>
            )}
          </DialogContent>
        </Grid>
      </Dialog>
    </>
  )
}

export default ModalPickup
