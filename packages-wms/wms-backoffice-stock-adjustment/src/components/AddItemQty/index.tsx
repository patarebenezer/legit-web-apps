/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Breadcrumbs,
  Stack,
  Typography,
  CardContent,
  Grid,
  Button,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  styled,
  tableCellClasses,
  TextField,
  Autocomplete
} from '@mui/material'
import { NavigateNext, Remove, Add } from '@mui/icons-material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'

/* Next Imports */
import Link from 'next/link'

/* Third Party Imports */
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import {
  useStockAdjustmentContext,
  useGetListProduct,
  useGetListUOM,
  usePostSubmitProductInventory,
  usePutUpdateQtyInventory,
  useGetListStockLocation
} from 'src/hooks'
import dayjs from 'dayjs'
import { NumericFormat } from 'react-number-format'
import { Controller, useForm } from 'react-hook-form'
import debounce from 'lodash/debounce'
import get from 'lodash/get'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { ModalConfirmation, ModalSubmit } from 'src/components'

/* Types Imports */
import type {
  IFormTypes,
  IListProduct,
  IListUOM,
  ITypeInventoriesDetail,
  IListStockLocation,
  IListSite
} from 'src/types'

type IProps = {
  masterWarehouseId: number | null
  inventoryAdjustmentId: string
  isMaintainExpDate: boolean
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-adjustment'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Inventory Adjustment
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-adjustment'>
    <Typography key='4' sx={{ cursor: 'pointer' }}>
      Stock Adjustment
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-adjustment/add'>
    <Typography key='4' sx={{ cursor: 'pointer' }}>
      Add New Stock Adjustment Number
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add Item Qty
  </Typography>
]

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddItemQty: React.FC<IProps> = props => {
  /* Params */
  const { masterWarehouseId, inventoryAdjustmentId, isMaintainExpDate } = props

  /* Hooks */
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: selectedSite?.sitesCode,
    firstMasterWarehouse: masterWarehouseId
  })
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [searchStockLocation, setSearchStockLocation] = useState<string>('')
  const [openModalSubmit, setIsOpenModalSubmit] = useState<boolean>(false)

  /* Hooks */
  const {
    persona,
    selectedProduct,
    clearSelectedProduct,
    isAddItem,
    toggleIsAddItem,
    setSelectedProduct,
    isOpenModalConfirmation,
    setIsOpenModalConfirmation,
    setInventorySame
  } = useStockAdjustmentContext()

  /* Stores */
  const {
    control,
    setValue,
    watch,
    handleSubmit,
    getValues,
    formState: { errors }
  } = useForm<IFormTypes>({
    defaultValues: {
      qty: null,
      item: null,
      uom: null,
      expiredDate: ''
    }
  })
  const [qty, item] = watch(['qty', 'item'])

  /* Vars */
  const isWarehouseAccount = persona === 'WAREHOUSE'

  /* Queries */
  const dataProductList = useGetListProduct(productListQuery)
  const { data: productList } = dataProductList

  const dataUOMList = useGetListUOM({ productId: item?.masterProductId as number })
  const { data: UOMList } = dataUOMList

  const dataStockLocation = useGetListStockLocation({
    search: searchStockLocation,
    masterWarehouseId
  })
  const { data: dataResStockLocation } = dataStockLocation

  /* Mutations */
  const { mutate: mutationAddProductInventories, isLoading: isLoadingProductInventory } = usePostSubmitProductInventory(
    { inventoryAdjustmentId }
  )

  const { mutate: mutationUpdateQty, isLoading: isLoadingUpdateQty } = usePutUpdateQtyInventory()

  /* Side Effects */
  useEffect(() => {
    if (selectedProduct) {
      setValue('qty', selectedProduct?.qty || null)
    }
  }, [selectedProduct, setValue])

  useEffect(() => {
    if (isWarehouseAccount || isAddItem) {
      setValue('location', dataResStockLocation?.data.data.find(el => el.warehouseTypeId === 2) || null)
    }
  }, [dataResStockLocation?.data.data, isAddItem, isWarehouseAccount, setValue])

  /* Funtions */
  const onToggleCloseModal = () => setIsOpenModalConfirmation(prev => !prev)
  const onToggleModalSubmit = () => setIsOpenModalSubmit(prev => !prev)

  const handleStockLocationSearch = debounce((value: string) => setSearchStockLocation(value), 1000)

  const onToggleYes = (data: ITypeInventoriesDetail) => {
    setSelectedProduct(data)
    toggleIsAddItem()
    onToggleCloseModal()
  }

  const handleProductSearch = debounce((value: string, type: string) => {
    setProductListQuery(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

  const onSubmit = (data: IFormTypes) => {
    const payload = {
      productId: data?.uom?.productId as number,
      warehouseTypeId: Number(data?.location?.warehouseTypeId),
      expiredDate:
        isMaintainExpDate || data?.item?.isHasExpiredDate
          ? (dayjs(new Date(data.expiredDate)).format('YYYY-MM-DD') as string)
          : null,
      qty: data.qty as number,
      productInventoryId: null
    }

    mutationAddProductInventories(
      { ...payload },
      {
        onSuccess: (data: any) => {
          onToggleModalSubmit()
          if (data) {
            if (data?.status === 200) {
              setInventorySame(data?.data)
              setIsOpenModalConfirmation(true)
            }
            if (data?.status === 201) {
              toggleIsAddItem()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Product Inventory success added'
                })
              )
            }
          }
        }
      }
    )
  }

  const onSubmitUpdate = (data: IFormTypes) => {
    const payload = {
      qty: data.qty as number,
      inventoryAdjustmentProductInventoryId: selectedProduct?.inventoryAdjustmentProductInventoryId as string
    }

    mutationUpdateQty(
      { ...payload },
      {
        onSuccess: (data: any) => {
          onToggleModalSubmit()
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Product Inventory success Edited'
              })
            )
            clearSelectedProduct()
          }
        }
      }
    )
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add Item Qty' />
        <CardContent>
          <Grid item xs={12}>
            <form>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <StyledTableCell>Item Code</StyledTableCell>
                      <StyledTableCell>Item Name</StyledTableCell>
                      <StyledTableCell>Location</StyledTableCell>
                      <StyledTableCell>Expired</StyledTableCell>
                      <StyledTableCell>QTY</StyledTableCell>
                      <StyledTableCell>UOM</StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>
                        <Typography>
                          {isAddItem ? (
                            <Controller
                              control={control}
                              name='item'
                              defaultValue={null}
                              rules={{ required: isAddItem }}
                              render={({ field: { onChange, ...rest } }) => (
                                <Autocomplete
                                  {...rest}
                                  options={productList?.data || []}
                                  getOptionLabel={(option: IListProduct) => option.productCode || ''}
                                  isOptionEqualToValue={(option, value) =>
                                    option.masterProductId === value.masterProductId
                                  }
                                  onChange={(_, value) => {
                                    onChange(value)
                                    setValue('uom', null)
                                  }}
                                  fullWidth
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      label='Item Code'
                                      placeholder='Enter Item Code'
                                      onChange={e => handleProductSearch(e.target.value, 'code')}
                                      onBlur={() => setProductListQuery(prev => ({ ...prev, code: '', name: '' }))}
                                      error={Boolean(errors?.item)}
                                      helperText={errors?.item ? 'This is required' : ''}
                                    />
                                  )}
                                />
                              )}
                            />
                          ) : (
                            selectedProduct?.productCode
                          )}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography>
                          {isAddItem ? (
                            <Controller
                              control={control}
                              name='item'
                              defaultValue={null}
                              rules={{ required: isAddItem }}
                              render={({ field: { onChange, ...rest } }) => (
                                <Autocomplete
                                  {...rest}
                                  options={productList?.data || []}
                                  getOptionLabel={(option: IListProduct) => option.productName || ''}
                                  isOptionEqualToValue={(option, value) =>
                                    option.masterProductId === value.masterProductId
                                  }
                                  fullWidth
                                  onChange={(_, value) => {
                                    onChange(value)
                                    setValue('uom', null)
                                  }}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      label='Item Name'
                                      placeholder='Enter Item Name'
                                      onChange={e => handleProductSearch(e.target.value, 'name')}
                                      onBlur={() => setProductListQuery(prev => ({ ...prev, code: '', name: '' }))}
                                      error={Boolean(errors?.item)}
                                      helperText={errors?.item ? 'This is required' : ''}
                                    />
                                  )}
                                />
                              )}
                            />
                          ) : (
                            selectedProduct?.productName
                          )}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography>
                          {isAddItem ? (
                            <Controller
                              control={control}
                              name='location'
                              rules={{ required: isAddItem }}
                              defaultValue={null}
                              render={({ field: { onChange, ...rest } }) => (
                                <Autocomplete
                                  {...rest}
                                  options={dataResStockLocation?.data.data || []}
                                  getOptionLabel={(option: IListStockLocation) => option.warehouseTypeName || ''}
                                  isOptionEqualToValue={(option, value) =>
                                    option.warehouseTypeId === value.warehouseTypeId
                                  }
                                  onChange={(_, value) => onChange(value)}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      label='Stock Location'
                                      placeholder='Enter Stock Location'
                                      onChange={e => handleStockLocationSearch(e.target.value)}
                                      onBlur={() => setSearchStockLocation('')}
                                      error={Boolean(errors?.location)}
                                      helperText={errors?.location ? 'This is required' : ''}
                                    />
                                  )}
                                />
                              )}
                            />
                          ) : (
                            selectedProduct?.warehouseTypeLocation
                          )}
                        </Typography>
                      </TableCell>
                      <TableCell style={{ width: 210 }}>
                        <Typography>
                          {isAddItem && isMaintainExpDate ? (
                            <Controller
                              name='expiredDate'
                              control={control}
                              rules={{ required: isAddItem && isMaintainExpDate && item?.isHasExpiredDate }}
                              render={({ field: { value, onChange } }) => (
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                  <DatePicker
                                    open={isOpenDatePicker}
                                    onOpen={() => setOpenDatePicker(true)}
                                    onClose={() => setOpenDatePicker(false)}
                                    label='Expired Date'
                                    value={value ?? ''}
                                    onChange={onChange}
                                    inputFormat='DD MMM YYYY'
                                    disableMaskedInput
                                    disabled={!Boolean(item) || !item?.isHasExpiredDate}
                                    renderInput={params => (
                                      <TextField
                                        {...params}
                                        onMouseDown={e => {
                                          setOpenDatePicker(true)
                                          e.preventDefault()
                                        }}
                                        error={Boolean(get(errors, 'expiredDate', null))}
                                        helperText={get(errors, 'expiredDate', null) ? 'This is required.' : ''}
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
                          ) : selectedProduct?.expiredDate ? (
                            dayjs(selectedProduct?.expiredDate).format('DD MMM YYYY')
                          ) : (
                            '-'
                          )}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ maxWidth: 150 }}>
                        <Stack direction='row' alignItems='center' spacing={2}>
                          <IconButton
                            disabled={!qty || Number(qty) <= 0}
                            onClick={() => setValue('qty', Number(qty) - 1, { shouldValidate: true })}
                          >
                            <Remove />
                          </IconButton>
                          <Controller
                            control={control}
                            name='qty'
                            defaultValue={0}
                            rules={{ required: true }}
                            render={({ field: { onChange, value, ...rest } }) => (
                              <NumericFormat
                                {...rest}
                                value={value || 0}
                                placeholder='0'
                                fullWidth
                                className='form-control'
                                customInput={TextField}
                                thousandSeparator=','
                                allowNegative={false}
                                decimalScale={2}
                                inputProps={{ style: { textAlign: 'center' } }}
                                onValueChange={({ floatValue }) => onChange(floatValue)}
                                error={Boolean(errors?.qty)}
                                helperText={errors?.qty ? 'This is required' : ''}
                              />
                            )}
                          />
                          <IconButton
                            onClick={() => setValue('qty', qty ? Number(qty) + 1 : 1, { shouldValidate: true })}
                          >
                            <Add />
                          </IconButton>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography>
                          {isAddItem ? (
                            <Controller
                              control={control}
                              name='uom'
                              defaultValue={null}
                              rules={{ required: isAddItem }}
                              render={({ field: { onChange, ...rest } }) => (
                                <Autocomplete
                                  {...rest}
                                  options={UOMList?.data || []}
                                  disabled={!item}
                                  getOptionLabel={(option: IListUOM) => option.unitOfMeasureName || ''}
                                  isOptionEqualToValue={(option, value) =>
                                    option.unitOfMeasureName === value.unitOfMeasureName
                                  }
                                  onChange={(_, value) => {
                                    onChange(value)
                                  }}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      label='Uom'
                                      placeholder='Enter Uom Name'
                                      {...(item
                                        ? {
                                            error: Boolean(errors?.uom),
                                            helperText: errors?.uom ? 'This is required' : ''
                                          }
                                        : {})}
                                    />
                                  )}
                                />
                              )}
                            />
                          ) : (
                            selectedProduct?.unitOfMeasureName
                          )}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </form>
          </Grid>
          <Grid item display='flex' direction='row-reverse' gap={3} mt={5}>
            <Grid item md={6}>
              <LoadingButton
                variant='contained'
                color='primary'
                onClick={handleSubmit(() => {
                  onToggleModalSubmit()
                })}
                fullWidth
                loading={isLoadingProductInventory || isLoadingUpdateQty}
              >
                Submit
              </LoadingButton>
            </Grid>
            <Grid item md={6}>
              <Button
                variant='outlined'
                color='primary'
                onClick={isAddItem ? toggleIsAddItem : clearSelectedProduct}
                fullWidth
                sx={{ width: '100%' }}
              >
                Cancel
              </Button>
            </Grid>
          </Grid>
        </CardContent>
        <ModalConfirmation
          onClose={onToggleCloseModal}
          open={isOpenModalConfirmation}
          onYes={(val: ITypeInventoriesDetail) => onToggleYes(val)}
        />
        <ModalSubmit
          onClose={onToggleModalSubmit}
          onYes={() => {
            if (isAddItem) {
              onSubmit(getValues())
            } else {
              onSubmitUpdate(getValues())
            }
          }}
          title='Are you sure to add Counted Qty to the System?'
          open={openModalSubmit}
        />
      </Card>
    </Stack>
  )
}

export default AddItemQty
