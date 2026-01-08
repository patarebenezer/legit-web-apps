import { useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
// import { useGetRequisitionSource } from 'src/hooks/foc'
import { get, debounce } from 'lodash'
import * as utils from '@prpo/utils'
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

import { isVisible, isMandatory, isEnable } from '../../../../common'
import { IListItem, IListVendor } from 'src/types'
import { HttpClient } from '@prpo/utils'

interface IProps {
  listVendor: IListVendor[] | undefined
  setFormData: (_val: any) => void
  searchItem: (_val: any) => void
  isReset: boolean
  btnSaveAction: boolean
  setForm: (_val: any) => any
}

export function formAddMoqItemQty(props: IProps) {
  const { setFormData, listVendor, searchItem, isReset, setForm, btnSaveAction } = props

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Free of Charge`)?.payload

  const [vendorValue, setVendorValue] = useState<any>()
  const [itemValue, setItemValue] = useState<any>()
  const [listItem, setListItem] = useState<any>()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<any>({
    defaultValues: {
      item_code: '',
      item_desc: '',
      vendor_code: '',
      vendor_name: '',
      qty: '',
      uom: undefined
    }
  })
  const wathcField = watch()

  const onResetField = useCallback(() => {
    reset({
      item_code: '',
      item_desc: '',
      vendor_code: '',
      vendor_name: '',
      qty: '',
      uom: undefined
    })
    setListItem(undefined)
    setItemValue(undefined)
    setVendorValue(undefined)
  }, [reset, setItemValue, setVendorValue, setListItem])

  const onSubmit = useCallback(
    (data: any) => {
      delete data.uom_list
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
          setValue('uom', undefined)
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
      setValue('item_code', activeTabData?.formAddState?.item_code)
      setValue('item_desc', activeTabData?.formAddState?.item_desc)
      setValue('vendor_code', activeTabData?.formAddState?.vendor_code)
      setValue('vendor_name', activeTabData?.formAddState?.vendor_name)
      setValue('qty', activeTabData?.formAddState?.qty)
      setValue('uom', activeTabData?.formAddState?.uom)
      setValue('uom_list', activeTabData?.formAddState?.uom_list)
      setVendorValue(activeTabData?.formAddState?.vendorValue)
      setItemValue(activeTabData?.formAddState?.itemValue)
      setListItem(activeTabData?.formAddState?.listItem)
    }
  }, [setVendorValue, setItemValue, setListItem])

  useEffect(() => {
    const data = {
      item_code: wathcField.item_code,
      item_desc: wathcField.item_desc,
      vendor_code: wathcField.vendor_code,
      vendor_name: wathcField.vendor_name,
      qty: wathcField.qty,
      uom: wathcField.uom,
      uom_list: wathcField.uom_list,
      vendorValue,
      itemValue,
      listItem
    }
    setForm(data)
  }, [
    wathcField.item_code,
    wathcField.item_desc,
    wathcField.vendor_code,
    wathcField.vendor_name,
    wathcField.qty,
    wathcField.uom,
    wathcField.uom_list,
    vendorValue,
    itemValue,
    listItem
  ])

  useEffect(() => {
    if (isReset) {
      onResetField()
    }
  }, [isReset, onResetField])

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
                        Form Add
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Grid container spacing={3}>
                        <Grid item xs={12}>
                          <>
                            <Autocomplete
                              disablePortal
                              id='moq_item_qty_add_vendor'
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
                              id='moq_item_qty_add_item_code'
                              disabled={listItem === undefined}
                              options={(listItem as IListItem[]) || []}
                              onChange={(_, values) => {
                                setItemValue(values)
                                setValue('item_code', values?.item_code)
                                setValue('item_desc', values?.item_desc)
                                setValue('uom_list', values?.uoms)
                                setValue('uom', values?.base_uom)
                              }}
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
                      </Grid>
                    </Grid>
                    <Grid item xs={12}>
                      <Grid container spacing={3}>
                        <Grid item xs={12} sx={{ pt: 3 }}>
                          MOQ Item Quantity
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='moq_item_qty_add_qty'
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
                              {...register('qty')}
                              error={get(errors, 'qty.message', '') === '' ? false : true}
                            />
                          </>
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                              <Select
                                id='moq_item_qty_add_uom'
                                value={wathcField.uom ? wathcField.uom : ' '}
                                size='small'
                                label='UoM'
                                disabled={wathcField.uom === undefined}
                                onChange={e => {
                                  setValue('uom', e.target.value)
                                }}
                              >
                                {wathcField?.uom_list?.map((item: any, idx: any) => (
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
                      id='moq_item_qty_add_reset'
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
                          id='moq_item_qty_add_btn_submit'
                          color='primary'
                          variant='contained'
                          type='submit'
                          sx={{ mr: 2 }}
                        >
                          Save
                        </Button>
                      </>
                    ) : (
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Save
                      </LoadingButton>
                    )}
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
    register,
    setValue,
    vendorValue,
    wathcField?.uom_list,
    wathcField.uom,
    btnSaveAction
  ])

  return renderMain
}

export default formAddMoqItemQty
