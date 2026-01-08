import { useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppSelector } from 'prpo/src/hooks/useStore'
// import { useGetRequisitionSource } from 'src/hooks/foc'
import { get, debounce } from 'lodash'
// import * as utils from '@prpo/utils'
import { HttpClient } from '@prpo/utils'
import { Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material'
// import { TabContext, TabList, TabPanel } from '@mui/lab'

// import { isVisible, isMandatory, isEnable } from '../../../../common'
import { IListVendor } from 'src/types'
import moment from 'moment'
import { DeleteConfirmation } from 'src/components'

interface IProps {
  dataItem: any
  listVendor: IListVendor[] | undefined
  setFormData: (_val: any) => void
  searchItem: (_val: any) => void
  actionDelete: () => void
  setForm: any
}

export function ModalAddUser(props: IProps) {
  const { setFormData, listVendor, searchItem, dataItem, setForm, actionDelete } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const [vendorValue, setVendorValue] = useState<any>()
  const [itemValue, setItemValue] = useState<any>()
  const [listItem, setListItem] = useState<any>()
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const optionListAppliesMultiply = ['Yes', 'No']

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<any>({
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

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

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
    if (dataItem) {
      const params: any = {
        QuerySearch: dataItem?.item_code,
        paged: false
      }
      const loadingState: any = document.getElementsByClassName('loadingScreen')[0]
      loadingState.style.display = 'flex'
      HttpClient.get(
        `/api/masterdata/itemsuoms/vendorcontract/${userData.user_whse.default_site_code}/${dataItem?.vendor_code}`,
        { params }
      )
        .then((response: any) => {
          console.log('response', response?.data?.result?.data)
          setListItem(response.data.result.data)
          setValue('applies_multiply', dataItem?.multiply ? 'Yes' : 'No')
          setValue('start_date', moment(dataItem?.start_date).format('YYYY-MM-DD'))
          setValue('end_date', moment(dataItem?.end_date).format('YYYY-MM-DD'))
          setValue('item_code', dataItem?.item_code)
          setValue('item_desc', dataItem?.item_name)
          setValue('qty_foc_item', dataItem?.free_of_charge)
          setValue('qty_minimum_order', dataItem?.min_order)
          setValue('uom_foc', dataItem?.uom_foc)
          setValue('uom_min_order', dataItem?.uom_min)
          setValue('vendor_code', dataItem?.vendor_code)
          setValue('vendor_name', dataItem?.vendor_name)
          setValue('UoM', response?.data?.result?.data[0]?.uoms)
          setVendorValue({
            vendor_code: dataItem?.vendor_code,
            vendor_name: dataItem?.vendor_name
          })
          setItemValue({
            item_code: dataItem?.item_code,
            item_desc: dataItem?.item_name
          })
          loadingState.style.display = 'none'
        })
        .catch((err: any) => {
          loadingState.style.display = 'none'
          console.log('error>>getUom', err)
        })
    }
  }, [reset, setVendorValue, setItemValue, setListItem, dataItem])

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
      itemValue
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
    itemValue
  ])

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
                            <TextField
                              disabled
                              id='foc_edit_vendor'
                              label='Vendor'
                              type='text'
                              size='small'
                              fullWidth
                              value={
                                vendorValue?.vendor_code !== undefined
                                  ? `${vendorValue?.vendor_code} - ${vendorValue?.vendor_name}`
                                  : ''
                              }
                              InputLabelProps={{ shrink: true }}
                              color='primary'
                              {...register('vendor_code')}
                            />
                          </>
                        </Grid>
                        <Grid item xs={12}>
                          <>
                            <TextField
                              disabled
                              id='foc_edit_item_code'
                              label='Item'
                              type='text'
                              size='small'
                              fullWidth
                              value={
                                itemValue?.item_code !== undefined
                                  ? `${itemValue?.item_code} - ${itemValue?.item_desc}`
                                  : ''
                              }
                              InputLabelProps={{ shrink: true }}
                              color='primary'
                              {...register('item_code')}
                            />
                          </>
                        </Grid>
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
                              disabled
                              id='foc_edit_qty_minimum_order'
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
                              {...register('qty_minimum_order')}
                              error={get(errors, 'qty_minimum_order.message', '') === '' ? false : true}
                            />
                          </>
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                              <Select
                                id='foc_edit_uom_min_order'
                                value={wathcField.uom_min_order ? wathcField.uom_min_order : ' '}
                                size='small'
                                label='UoM'
                                disabled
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
                              disabled
                              id='foc_edit_qty_foc_item'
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
                              {...register('qty_foc_item')}
                              error={get(errors, 'qty_foc_item.message', '') === '' ? false : true}
                            />
                          </>
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                              <Select
                                id='foc_edit_uom_foc'
                                value={wathcField.uom_foc ? wathcField.uom_foc : ' '}
                                size='small'
                                label='UoM'
                                disabled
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
                              disabled
                              id='foc_edit_start_date'
                              label='Start Date'
                              type='date'
                              size='small'
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              InputProps={{ inputProps: { max: new Date(wathcField.end_date).toJSON()?.slice(0, 10) } }}
                              placeholder='Start Date'
                              color='primary'
                              {...register('start_date')}
                              error={get(errors, 'start_date.message', '') === '' ? false : true}
                            />
                          </>
                        </Grid>
                        <Grid item xs={4}>
                          <>
                            <TextField
                              disabled
                              id='foc_edit_end_date'
                              label='End Date'
                              type='date'
                              size='small'
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              InputProps={{
                                inputProps: { min: new Date(wathcField.start_date).toJSON()?.slice(0, 10) }
                              }}
                              placeholder='End Date'
                              color='primary'
                              {...register('end_date')}
                              error={get(errors, 'end_date.message', '') === '' ? false : true}
                            />
                          </>
                        </Grid>
                        <Grid item xs={4}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>Applies Multiply</InputLabel>
                              <Select
                                id='foc_edit_applies_multiply'
                                value={wathcField.applies_multiply ? wathcField.applies_multiply : 'Yes'}
                                size='small'
                                label='Applies Multiply'
                                disabled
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
                      id='foc_edit_btn_delete'
                      color='error'
                      variant='contained'
                      type='button'
                      // sx={{ mr: 2 }}
                      onClick={toggleModalDelete}
                    >
                      Delete
                    </Button>
                    {/* <Button id='foc_edit_btn_submit' color='primary' variant='contained' type='submit'>
                      Update
                    </Button> */}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </form>
        <DeleteConfirmation
          openModalDelete={openModalDelete}
          toggleModalDelete={toggleModalDelete}
          data={dataItem}
          onDeleteData={actionDelete}
        />
      </>
    )
  }, [
    handleItemSearch,
    handleSubmit,
    itemValue,
    listItem,
    listVendor,
    onSubmit,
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
    openModalDelete,
    toggleModalDelete
  ])

  return renderMain
}

export default ModalAddUser
