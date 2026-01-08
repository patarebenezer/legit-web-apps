import { useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
// import { useGetRequisitionSource } from 'src/hooks/foc'
import { get, debounce } from 'lodash'
// import * as utils from '@prpo/utils'
import {
  Autocomplete,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography
} from '@mui/material'
// import { TabContext, TabList, TabPanel } from '@mui/lab'

// import { isVisible, isMandatory, isEnable } from '../../../../common'
import { FormAddFoc, IListItem, IListVendor } from 'src/types'
import { HttpClient } from '@prpo/utils'
import moment from 'moment'

interface IProps {
  listVendor: IListVendor[] | undefined
  setFormData: (_val: any) => void
  searchItem: (_val: any) => void
  isReset: boolean
  btnSaveAction: boolean
  setForm: (_val: any) => any
}

export function formAddFoc(props: IProps) {
  const { setFormData, listVendor, searchItem, isReset, setForm, btnSaveAction } = props

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Free of Charge`)?.payload

  const [vendorValue, setVendorValue] = useState<any>()
  const [itemValue, setItemValue] = useState<any>()
  const [listItem, setListItem] = useState<any>()
  const optionListAppliesMultiply = ['Yes', 'No']

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<FormAddFoc>({
    defaultValues: {
      applies_multiply: 'Yes',
      end_date: '',
      item_code: '',
      item_desc: '',
      qty_foc_item: '',
      qty_minimum_order: '',
      start_date: '',
      uom_foc: undefined,
      uom_min_order: undefined,
      vendor_code: '',
      vendor_name: ''
    }
  })
  const wathcField = watch()

  const onResetField = useCallback(() => {
    reset({
      applies_multiply: 'Yes',
      end_date: '',
      item_code: '',
      item_desc: '',
      qty_foc_item: '',
      qty_minimum_order: '',
      start_date: '',
      uom_foc: undefined,
      uom_min_order: undefined,
      vendor_code: '',
      vendor_name: ''
    })
    setListItem(undefined)
    setItemValue(undefined)
    setVendorValue(undefined)
  }, [reset, setItemValue, setVendorValue, setListItem])

  const onSubmit = useCallback(
    (data: any) => {
      delete data.UoM
      setFormData(data)
    },
    [setFormData]
  )

  const handleItemSearch = debounce((value: string) => {
    searchItem(value)
  }, 1000)

  const getListItem = useCallback(
    (vendor: any, item: any) => {
      const loadingState: any = document.getElementsByClassName('loadingScreen')[0]
      loadingState.style.display = 'flex'
      const params = {
        QuerySearch: item,
        Paged: false
      }
      HttpClient.get(
        `/api/masterdata/itemsuoms/vendorcontract/${userData.user_whse.default_site_code}/${
          vendor.vendor_code !== undefined ? vendor.vendor_code : vendorValue.vendor_code
        }`,
        {
          params
        }
      )
        .then((response: any) => {
          setListItem(response.data.result.data)
          setItemValue(undefined)
          setValue('uom_min_order', undefined)
          setValue('uom_foc', undefined)
          loadingState.style.display = 'none'
        })
        .catch((err: any) => {
          loadingState.style.display = 'none'
          console.log('error>>getListItem', err)
        })
    },
    [setValue, setListItem, setItemValue, vendorValue]
  )

  useEffect(() => {
    if (activeTabData?.formAddState !== undefined) {
      setValue('applies_multiply', activeTabData?.formAddState?.applies_multiply)
      setValue('end_date', activeTabData?.formAddState?.end_date)
      setValue('item_code', activeTabData?.formAddState?.item_code)
      setValue('item_desc', activeTabData?.formAddState?.item_desc)
      setValue('qty_foc_item', activeTabData?.formAddState?.qty_foc_item)
      setValue('qty_minimum_order', activeTabData?.formAddState?.qty_minimum_order)
      setValue('start_date', activeTabData?.formAddState?.start_date)
      setValue('uom_foc', activeTabData?.formAddState?.uom_foc)
      setValue('uom_min_order', activeTabData?.formAddState?.uom_min_order)
      setValue('vendor_code', activeTabData?.formAddState?.vendor_code)
      setValue('vendor_name', activeTabData?.formAddState?.vendor_name)
      setValue('UoM', activeTabData?.formAddState?.UoM)
      setVendorValue(activeTabData?.formAddState?.vendorValue)
      setItemValue(activeTabData?.formAddState?.itemValue)
      setListItem(activeTabData?.formAddState?.listItem)
    }
  }, [setVendorValue, setItemValue, setListItem])

  useEffect(() => {
    const data = {
      applies_multiply: wathcField.applies_multiply,
      end_date: wathcField.end_date,
      item_code: wathcField.item_code,
      item_desc: wathcField.item_desc,
      qty_foc_item: wathcField.qty_foc_item,
      qty_minimum_order: wathcField.qty_minimum_order,
      start_date: wathcField.start_date,
      uom_foc: wathcField.uom_foc,
      uom_min_order: wathcField.uom_min_order,
      vendor_code: wathcField.vendor_code,
      vendor_name: wathcField.vendor_name,
      UoM: wathcField.UoM,
      vendorValue,
      itemValue,
      listItem
    }
    setForm(data)
  }, [
    wathcField.applies_multiply,
    wathcField.end_date,
    wathcField.item_code,
    wathcField.item_desc,
    wathcField.qty_foc_item,
    wathcField.qty_minimum_order,
    wathcField.start_date,
    wathcField.uom_foc,
    wathcField.uom_min_order,
    wathcField.vendor_code,
    wathcField.vendor_name,
    wathcField.UoM,
    vendorValue,
    itemValue,
    listItem
  ])

  useEffect(() => {
    if (isReset) {
      onResetField()
    }
  }, [isReset, onResetField])

  // console.log("vendorValue", vendorValue);

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Grid container>
              <Grid item xs={12}>
                <Grid container>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Typography variant='h6' gutterBottom sx={{ mb: 2 }}>
                        Free of Charge Item
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Grid container spacing={3}>
                        <Grid item xs={12}>
                          <>
                            <Autocomplete
                              disablePortal
                              id='foc_add_vendor'
                              options={(listVendor as IListVendor[]) || []}
                              onChange={(_, values) => {
                                if (values !== null) {
                                  setVendorValue(values)
                                  setValue('vendor_code', values?.vendor_code)
                                  setValue('vendor_name', values?.vendor_name)
                                  getListItem(values, '')
                                }
                              }}
                              getOptionLabel={(options: IListVendor) =>
                                `${options.vendor_code} - ${options.vendor_name}`
                              }
                              isOptionEqualToValue={(option, value) => option.vendor_code === value.vendor_code}
                              value={
                                vendorValue
                                  ? vendorValue
                                  : {
                                      vendor_code: '',
                                      vendor_name: ''
                                    }
                              }
                              renderOption={(
                                props: React.HTMLAttributes<HTMLLIElement>,
                                option: Partial<IListVendor>
                              ) => {
                                return (
                                  <li {...props} key={option.vendor_code}>
                                    {option.vendor_code} - {option.vendor_name}
                                  </li>
                                )
                              }}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  placeholder='Vendor'
                                  size='small'
                                  InputLabelProps={{ shrink: true }}
                                  label='Vendor'
                                  error={get(errors, 'item.message', '') === '' ? false : true}
                                />
                              )}
                            />
                          </>
                        </Grid>
                        <Grid item xs={12}>
                          <>
                            <Autocomplete
                              disablePortal
                              id='foc_add_item_code'
                              disabled={listItem === undefined}
                              options={(listItem as IListItem[]) || []}
                              onChange={(_, values) => {
                                setItemValue(values)
                                setValue('item_code', values?.item_code)
                                setValue('item_desc', values?.item_desc)
                                setValue('UoM', values?.uoms)
                                setValue('uom_min_order', values?.base_uom)
                                setValue('uom_foc', values?.base_uom)
                              }}
                              // onChangeCapture={(e: ChangeEvent<HTMLInputElement>) => {
                              //   handleItemSearch(e.target.value)
                              // }}
                              getOptionLabel={(options: IListItem) => `${options.item_code} - ${options.item_desc}`}
                              isOptionEqualToValue={(option, value) => option.item_code === value.item_code}
                              value={
                                itemValue
                                  ? itemValue
                                  : {
                                      item_code: '',
                                      item_desc: ''
                                    }
                              }
                              renderOption={(
                                props: React.HTMLAttributes<HTMLLIElement>,
                                option: Partial<IListItem>
                              ) => {
                                return (
                                  <li {...props} key={option.item_code}>
                                    {option.item_code} - {option.item_desc}
                                  </li>
                                )
                              }}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  placeholder='Item'
                                  size='small'
                                  InputLabelProps={{ shrink: true }}
                                  label='Item'
                                  error={get(errors, 'item.message', '') === '' ? false : true}
                                />
                              )}
                            />
                          </>
                        </Grid>
                        {/* <Grid item xs={12}>
                          <>
                            <TextField
                              disabled
                              id='foc_add_item_desc'
                              label='Item Desc'
                              type='text'
                              size='small'
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              color='primary'
                            {...register('item_desc')}
                            error={get(errors, 'item_desc.message', '') === '' ? false : true}
                            />
                          </>
                        </Grid> */}
                      </Grid>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='h6' gutterBottom sx={{ mb: 2 }}>
                        Detail FOC
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Grid container spacing={3}>
                        <Grid item xs={6} sx={{ pt: '0px !important' }}>
                          Minimum Order
                        </Grid>
                        <Grid item xs={6} sx={{ pt: '0px !important' }}>
                          Free of Charge Item
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='foc_add_qty_minimum_order'
                              label='QTY'
                              type='text'
                              size='small'
                              fullWidth
                              placeholder='QTY'
                              color='primary'
                              InputLabelProps={{ shrink: true }}
                              onKeyPress={event => {
                                if (!/^[0-9|\.]+$/.test(event.key)) {
                                  event.preventDefault()
                                }
                              }}
                              {...register('qty_minimum_order', { required: 'This is required.' })}
                              error={get(errors, 'qty_minimum_order.message', '') === '' ? false : true}
                              helperText={get(errors, 'qty_minimum_order.message', undefined)}
                            />
                          </>
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                              <Select
                                id='foc_add_uom_min_order'
                                value={wathcField.uom_min_order ? wathcField.uom_min_order : ' '}
                                size='small'
                                label='UoM'
                                disabled={wathcField.uom_min_order === undefined}
                                onChange={e => {
                                  setValue('uom_min_order', e.target.value)
                                }}
                              >
                                {wathcField?.UoM?.map((item: any, idx: any) => (
                                  <MenuItem key={idx} value={item}>
                                    {item}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </>
                        </Grid>

                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='foc_add_qty_foc_item'
                              label='QTY'
                              type='text'
                              size='small'
                              fullWidth
                              placeholder='QTY'
                              color='primary'
                              InputLabelProps={{ shrink: true }}
                              onKeyPress={event => {
                                if (!/^[0-9|\.]+$/.test(event.key)) {
                                  event.preventDefault()
                                }
                              }}
                              {...register('qty_foc_item', { required: 'This is required.' })}
                              error={get(errors, 'qty_foc_item.message', '') === '' ? false : true}
                              helperText={get(errors, 'qty_foc_item.message', undefined)}
                            />
                          </>
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                              <Select
                                id='foc_add_uom_foc'
                                value={wathcField.uom_foc ? wathcField.uom_foc : ' '}
                                size='small'
                                label='UoM'
                                disabled={wathcField.uom_foc === undefined}
                                onChange={e => {
                                  setValue('uom_foc', e.target.value)
                                }}
                              >
                                {wathcField?.UoM?.map((item: any, idx: any) => (
                                  <MenuItem key={idx} value={item}>
                                    {item}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid item xs={12}>
                      <Grid container spacing={3}>
                        <Grid item xs={4}>
                          <>
                            <TextField
                              id='foc_add_start_date'
                              label='Start Date'
                              type='date'
                              size='small'
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              InputProps={{
                                inputProps: {
                                  max: moment(wathcField.end_date).format('YYYY-MM-DD')
                                }
                              }}
                              placeholder='Start Date'
                              color='primary'
                              {...register('start_date', { required: 'This is required.' })}
                              error={get(errors, 'start_date.message', '') === '' ? false : true}
                              helperText={get(errors, 'start_date.message', undefined)}
                            />
                          </>
                        </Grid>
                        <Grid item xs={4}>
                          <>
                            <TextField
                              id='foc_add_end_date'
                              label='End Date'
                              type='date'
                              size='small'
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              InputProps={{
                                inputProps: {
                                  min: moment(wathcField.start_date).format('YYYY-MM-DD')
                                }
                              }}
                              placeholder='End Date'
                              color='primary'
                              {...register('end_date', { required: 'This is required.' })}
                              error={get(errors, 'end_date.message', '') === '' ? false : true}
                              helperText={get(errors, 'end_date.message', undefined)}
                            />
                          </>
                        </Grid>
                        <Grid item xs={4}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>Applies Multiply</InputLabel>
                              <Select
                                id='foc_add_applies_multiply'
                                value={wathcField.applies_multiply ? wathcField.applies_multiply : 'Yes'}
                                size='small'
                                label='Applies Multiply'
                                onChange={e => {
                                  setValue('applies_multiply', e.target.value)
                                }}
                              >
                                {optionListAppliesMultiply.map((item: any, idx: any) => (
                                  <MenuItem key={idx} value={item}>
                                    {item}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={12} sx={{ mt: 5, textAlign: 'right' }}>
                    <Button
                      id='mq_add_reset'
                      color='error'
                      variant='contained'
                      size='medium'
                      type='button'
                      sx={{ mr: 2 }}
                      onClick={onResetField}
                    >
                      Reset
                    </Button>

                    {!btnSaveAction ? (
                      <>
                        <Button
                          id='foc_add_btn_submit'
                          color='primary'
                          variant='contained'
                          type='submit'
                          // sx={{ mr: 2 }}
                        >
                          Save
                        </Button>
                      </>
                    ) : (
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Save
                      </LoadingButton>
                    )}
                    {/* <Button id='foc_add_btn_delete' color='error' variant='contained' type='button'>
                      Delete
                    </Button> */}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    handleItemSearch,
    handleSubmit,
    itemValue,
    listItem,
    listVendor,
    onSubmit,
    onResetField,
    optionListAppliesMultiply,
    register,
    setValue,
    vendorValue,
    wathcField?.UoM,
    wathcField.applies_multiply,
    wathcField.uom_min_order,
    wathcField.uom_foc,
    wathcField.ordered,
    wathcField.start_date,
    wathcField.end_date,
    btnSaveAction
  ])

  return renderMain
}

export default formAddFoc
