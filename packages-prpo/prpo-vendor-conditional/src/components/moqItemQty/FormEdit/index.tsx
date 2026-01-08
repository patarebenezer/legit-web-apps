import { useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppSelector } from 'prpo/src/hooks/useStore'
// import { useGetRequisitionSource } from 'src/hooks/foc'
import { get, debounce } from 'lodash'
import { HttpClient } from '@prpo/utils'
import { Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material'

import { IListVendor } from 'src/types'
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

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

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
          setListItem(response.data.result.data)
          setValue('item_code', dataItem?.item_code)
          setValue('item_desc', dataItem?.item_name)
          setValue('vendor_code', dataItem?.vendor_code)
          setValue('vendor_name', dataItem?.vendor_name)
          setValue('qty', dataItem?.qty)
          setValue('uom', dataItem?.uom)
          setValue('uom_list', response?.data?.result?.data[0]?.uoms)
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
      item_code: wathcField.item_code,
      item_desc: wathcField.item_desc,
      vendor_code: wathcField.vendor_code,
      vendor_name: wathcField.vendor_name,
      qty: wathcField.qty,
      uom: wathcField.uom,
      uom_list: wathcField.uom_list,
      vendorValue,
      itemValue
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
                        Form Update
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Grid container spacing={3}>
                        <Grid item xs={12}>
                          <>
                            <TextField
                              disabled
                              id='moq_item_qty_edit_vendor'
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
                              id='moq_item_qty_edit_item_code'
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
                      <Grid container spacing={3}>
                        <Grid item xs={12} sx={{ pt: 3 }}>
                          MOQ Item Quantity
                        </Grid>
                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='moq_item_qty_edit_qty'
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
                                id='moq_item_qty_edit_uom'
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
                      id='moq_item_qty_edit_btn_delete'
                      color='error'
                      variant='contained'
                      type='button'
                      sx={{ mr: 2 }}
                      onClick={toggleModalDelete}
                    >
                      Delete
                    </Button>
                    <Button id='moq_item_qty_edit_btn_submit' color='primary' variant='contained' type='submit'>
                      Update
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </form>
        <DeleteConfirmation
          toggleModalDelete={toggleModalDelete}
          data={dataItem}
          openModalDelete={openModalDelete}
          onDeleteData={actionDelete}
        />
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    vendorValue?.vendor_code,
    vendorValue?.vendor_name,
    register,
    itemValue?.item_code,
    itemValue?.item_desc,
    errors,
    wathcField.uom,
    wathcField?.uom_list,
    actionDelete,
    toggleModalDelete,
    dataItem,
    openModalDelete,
    setValue
  ])

  return renderMain
}

export default ModalAddUser
