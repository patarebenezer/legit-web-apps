import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  Autocomplete,
  Box,
  Button,
  CardHeader,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@mui/material'

import { LoadingButton } from '@mui/lab'

import { useForm } from 'react-hook-form'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useGetListItem } from 'src/hooks/itemGuarantee'
import { IFormItemGuarantee } from 'src/types'
import { isEmpty } from 'lodash'
import { Save } from '@mui/icons-material'
import { DeleteConfirmation } from 'src/components'

interface IProps {
  dataItem: any
  setFormData: (val: any) => void
  setFormTemp: (val: any) => void
  onActionDelete: () => void
  isLoadingAction: boolean
}

export function FormEdit(props: IProps) {
  const { setFormTemp, setFormData, dataItem, onActionDelete, isLoadingAction } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Item Guarantee')?.payload

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const [uomValue, setUomValue] = useState<any>(null)

  const getListItem = useGetListItem({
    vendor_code: dataItem.vendor_code
  })
  const { data: listItem } = getListItem

  const itemListSelected = listItem?.listItems?.find(e => e.item_code === dataItem.item_code)

  const optionList = useMemo(() => {
    return ['Yes', 'No']
  }, [])

  const {
    handleSubmit,
    watch,
    setValue,
    // reset,
    formState: {}
  } = useForm<IFormItemGuarantee>({
    defaultValues: {}
  })

  const wathcField = watch()

  const onSubmit = useCallback(
    (data: any) => {
      delete data.uoms
      setFormData(data)
    },
    [setFormData]
  )

  useEffect(() => {
    if (!isEmpty(listItem?.listItems)) {
      setUomValue(activeTabData?.formEditState?.uom ? activeTabData?.formEditState?.uom : dataItem.uom)
      setValue('id', activeTabData?.formEditState?.id ? activeTabData?.formEditState?.id : dataItem.id)
      setValue(
        'item_code',
        activeTabData?.formEditState?.item_code ? activeTabData?.formEditState?.item_code : dataItem.item_code
      )
      setValue(
        'item_desc',
        activeTabData?.formEditState?.item_desc ? activeTabData?.formEditState?.item_desc : dataItem.item_desc
      )
      setValue(
        'vendor_code',
        activeTabData?.formEditState?.vendor_code ? activeTabData?.formEditState?.vendor_code : dataItem.vendor_code
      )
      setValue(
        'whse_code',
        activeTabData?.formEditState?.whse_code ? activeTabData?.formEditState?.whse_code : dataItem.whse_code
      )
      setValue(
        'vendor_name',
        activeTabData?.formEditState?.vendor_name ? activeTabData?.formEditState?.vendor_name : dataItem.vendor_name
      )
      setValue('uom', activeTabData?.formEditState?.uom ? activeTabData?.formEditState?.uom : dataItem.uom)
      setValue('uoms', activeTabData?.formEditState?.uoms ? activeTabData?.formEditState?.uoms : itemListSelected?.uoms)
      setValue(
        'crate_guarantee',
        activeTabData?.formEditState ? activeTabData?.formEditState?.crate_guarantee : dataItem.crate_guarantee
      )
      setValue(
        'bottle_guarantee',
        activeTabData?.formEditState ? activeTabData?.formEditState?.bottle_guarantee : dataItem.bottle_guarantee
      )
    }
  }, [
    activeTabData?.formEditState,
    activeTabData?.formEditState?.bottle_guarantee,
    activeTabData?.formEditState?.crate_guarantee,
    activeTabData?.formEditState?.id,
    activeTabData?.formEditState?.itemValue,
    activeTabData?.formEditState?.item_code,
    activeTabData?.formEditState?.item_desc,
    activeTabData?.formEditState?.uom,
    activeTabData?.formEditState?.uoms,
    activeTabData?.formEditState?.vendorValue,
    activeTabData?.formEditState?.vendor_code,
    activeTabData?.formEditState?.vendor_name,
    activeTabData?.formEditState?.whse_code,
    dataItem.whse_code,
    dataItem.bottle_guarantee,
    dataItem.crate_guarantee,
    dataItem.id,
    dataItem.item_code,
    dataItem.item_desc,
    dataItem.uom,
    dataItem.vendor_code,
    dataItem.vendor_name,
    itemListSelected,
    listItem?.listItems,
    setValue
  ])

  useEffect(() => {
    const data = {}
    setFormTemp(data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const data = {
      id: wathcField.id,
      uom: wathcField.uom,
      uoms: wathcField.uoms,
      crate_guarantee: wathcField.crate_guarantee,
      bottle_guarantee: wathcField.bottle_guarantee,
      uomValue
    }
    setFormTemp(data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uomValue, wathcField.bottle_guarantee, wathcField.crate_guarantee, wathcField.uom, wathcField.uoms])

  const renderMain = useMemo(() => {
    return (
      <>
        <CardHeader title='Form Edit Item Guarantee' />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3} paddingX={3} paddingY={5}>
            <Grid item xs={12} md={6}>
              <Grid item xs={12} mb={4}>
                <TextField
                  id='item_guarantee_whse_code'
                  label='WHSE code'
                  placeholder='WHSE code'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  value={dataItem.whse_code}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} mb={4}>
                <TextField
                  id='item_guarantee_vendor_code'
                  label='Vendor Code'
                  placeholder='Vendor Code'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  value={`${dataItem.vendor_code} - ${dataItem.vendor_name}`}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} mb={4}>
                <TextField
                  id='item_guarantee_item_code'
                  label='Item Code'
                  placeholder='Item Code'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  value={dataItem.item_code}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              <Grid item xs={12} mb={4}>
                <TextField
                  id='item_guarantee_item_desc'
                  label='Item Desc'
                  placeholder='Item Desc'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  value={dataItem.item_desc}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} mb={4}>
                <Autocomplete
                  id='item_guarantee_uom'
                  disablePortal
                  disableClearable
                  limitTags={2}
                  value={uomValue}
                  disabled={!!!listItem?.listItems}
                  options={wathcField?.uoms || []}
                  onChange={(_, values) => {
                    setUomValue(values)
                    setValue('uom', values)
                  }}
                  getOptionLabel={(options: any) => options || options}
                  isOptionEqualToValue={(option, value) => option === value}
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={option}>
                        {option}
                      </li>
                    )
                  }}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='UoM'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='UoM'
                      color='primary'
                    />
                  )}
                />
              </Grid>
              <Grid container spacing={3}>
                <Grid item xs={6} mb={4}>
                  <FormControl fullWidth>
                    <InputLabel id='demo-simple-select-label'>Crate Guarantee</InputLabel>
                    <Select
                      id='item_guarantee_crate_guarantee'
                      value={wathcField.crate_guarantee ? 'Yes' : 'No'}
                      size='small'
                      label='Create Guarantee'
                      onChange={e => {
                        setValue('crate_guarantee', e.target.value === 'Yes' ? true : false)
                      }}
                    >
                      {optionList.map((item: any, idx: any) => (
                        <MenuItem key={idx} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6} mb={4}>
                  <FormControl fullWidth>
                    <InputLabel id='demo-simple-select-label'>Bottle Guarantee</InputLabel>
                    <Select
                      id='item_guarantee_bottle_guarantee'
                      value={wathcField.bottle_guarantee ? 'Yes' : 'No'}
                      size='small'
                      label='Bottle Guarantee'
                      onChange={e => {
                        setValue('bottle_guarantee', e.target.value === 'Yes' ? true : false)
                      }}
                    >
                      {optionList.map((item: any, idx: any) => (
                        <MenuItem key={idx} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={12} mt={10}>
              <Box display={'flex'} justifyContent={'end'} gap={3}>
                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Delete
                  </LoadingButton>
                ) : (
                  <Button
                    id='item_guarantee_delete'
                    color='error'
                    variant='contained'
                    size='medium'
                    type='button'
                    onClick={toggleModalDelete}
                  >
                    Delete
                  </Button>
                )}

                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Update
                  </LoadingButton>
                ) : (
                  <Button id='item_guarantee_save' color='primary' variant='contained' size='medium' type='submit'>
                    Update
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </form>
        <DeleteConfirmation
          toggleModalDelete={toggleModalDelete}
          data={dataItem}
          openModalDelete={openModalDelete}
          onDeleteData={onActionDelete}
        />
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    dataItem,

    uomValue,
    listItem?.listItems,
    wathcField?.uoms,
    wathcField.crate_guarantee,
    wathcField.bottle_guarantee,
    optionList,
    isLoadingAction,
    toggleModalDelete,
    openModalDelete,
    onActionDelete,
    setValue
  ])

  return renderMain
}

export default FormEdit
