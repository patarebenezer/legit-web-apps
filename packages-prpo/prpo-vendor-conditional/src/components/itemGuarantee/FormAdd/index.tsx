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
import { useGetListItem, useGetListVendorRank, useGetListWarehouse } from 'src/hooks/itemGuarantee'
import { IFormItemGuarantee, IListItem } from 'src/types'
import { Save } from '@mui/icons-material'

interface IProps {
  setFormData: (val: any) => void
  setFormTemp: (val: any) => void
  isReset: boolean
  isLoadingAction: boolean
}

export function FormAdd(props: IProps) {
  const { setFormTemp, setFormData, isReset, isLoadingAction } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Item Guarantee')?.payload

  const [vendorCodeTemp, setVendorCodeTemp] = useState<string>('')
  const [whseCodeTemp, setWhseCodeTemp] = useState<string>('')

  const [whseValue, setWhseValue] = useState<any>(null)
  const [vendorValue, setVendorValue] = useState<any>(null)
  const [itemValue, setItemValue] = useState<any>(null)
  const [uomValue, setUomValue] = useState<any>(null)

  const getListVendorRank = useGetListVendorRank({
    whse_code: whseCodeTemp
  })
  const { data: listVendorRank, isFetching: listVendorIsFetch } = getListVendorRank

  const getListItem = useGetListItem({
    vendor_code: vendorCodeTemp
  })
  const { data: listItem } = getListItem

  const getListWarehouse = useGetListWarehouse()
  const { data: listWarehouse } = getListWarehouse

  const optionList = useMemo(() => {
    return ['Yes', 'No']
  }, [])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: {}
  } = useForm<IFormItemGuarantee>({
    defaultValues: {
      crate_guarantee: true,
      bottle_guarantee: true
    }
  })

  const wathcField = watch()

  const requiredFields = [wathcField.vendor_code, wathcField.item_code, wathcField.uom]
  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  const onActionGetItem = useCallback((vendor_code: string) => {
    setVendorCodeTemp(vendor_code)
  }, [])

  const onResetField = useCallback(() => {
    reset({
      whse_code: '',
      item_code: '',
      item_desc: '',
      vendor_code: '',
      vendor_name: '',
      uom: '',
      uoms: [],
      crate_guarantee: true,
      bottle_guarantee: true
    })
    setWhseCodeTemp('')
    setVendorCodeTemp('')
    setWhseValue(null)
    setVendorValue(null)
    setItemValue(null)
    setUomValue(null)
  }, [reset])

  const onSubmit = useCallback(
    (data: any) => {
      delete data.id
      delete data.uoms

      setFormData(data)
    },
    [setFormData]
  )

  useEffect(() => {
    const data = {
      item_code: wathcField.item_code,
      item_desc: wathcField.item_desc,
      vendor_code: wathcField.vendor_code,
      vendor_name: wathcField.vendor_name,
      whse_code: wathcField.whse_code,
      uom: wathcField.uom,
      uoms: wathcField.uoms,
      crate_guarantee: wathcField.crate_guarantee,
      bottle_guarantee: wathcField.bottle_guarantee,
      whseCodeTemp,
      vendorCodeTemp,
      vendorValue,
      whseValue,
      itemValue,
      uomValue
    }
    setFormTemp(data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    itemValue,
    whseValue,
    uomValue,
    vendorCodeTemp,
    vendorValue,
    whseCodeTemp,
    wathcField.bottle_guarantee,
    wathcField.crate_guarantee,
    wathcField.item_code,
    wathcField.item_desc,
    wathcField.uom,
    wathcField.uoms,
    wathcField.vendor_code,
    wathcField.vendor_name,
    wathcField.whse_code
  ])

  useEffect(() => {
    if (activeTabData?.formAddState !== undefined) {
      setValue('item_code', activeTabData?.formAddState?.item_code)
      setValue('item_desc', activeTabData?.formAddState?.item_desc)
      setValue('vendor_code', activeTabData?.formAddState?.vendor_code)
      setValue('vendor_name', activeTabData?.formAddState?.vendor_name)
      setValue('whse_code', activeTabData?.formAddState?.whse_code)
      setValue('uom', activeTabData?.formAddState?.uom)
      setValue('uoms', activeTabData?.formAddState?.uoms)
      setValue('crate_guarantee', activeTabData?.formAddState?.crate_guarantee)
      setValue('bottle_guarantee', activeTabData?.formAddState?.bottle_guarantee)
      setWhseValue(activeTabData?.formAddState?.whseValue)
      setWhseCodeTemp(activeTabData?.formAddState?.whseCodeTemp)
      setVendorCodeTemp(activeTabData?.formAddState?.vendorCodeTemp)
      setVendorValue(activeTabData?.formAddState?.vendorValue)
      setItemValue(activeTabData?.formAddState?.itemValue)
      setUomValue(activeTabData?.formAddState?.uomValue)
    }
  }, [activeTabData?.formAddState, setValue])

  useEffect(() => {
    if (isReset) {
      onResetField()
    }
  }, [isReset, onResetField])

  const renderMain = useMemo(() => {
    return (
      <>
        <CardHeader title='Form Add Item Guarantee' />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3} paddingX={3} paddingY={5}>
            <Grid item xs={12} md={6}>
              <Grid item xs={12} mb={4}>
                <Autocomplete
                  id='item_guarantee_whse_code'
                  disablePortal
                  disableClearable
                  limitTags={2}
                  disabled={!!!listWarehouse}
                  value={whseValue}
                  options={
                    listWarehouse?.map((e: any) => ({
                      ...e,
                      whseLabel: e?.whse_code
                    })) || []
                  }
                  onChange={(_, values) => {
                    setWhseCodeTemp(values.whse_code)
                    setWhseValue(values)
                    setValue('whse_code', values.whse_code)

                    setValue('vendor_code', '')
                    setValue('vendor_name', '')
                    setValue('item_code', '')
                    setValue('item_desc', '')
                    setValue('uom', '')
                    setValue('uoms', [])
                    setItemValue(null)
                    setUomValue(null)
                    setVendorCodeTemp('')
                    setVendorValue(null)
                  }}
                  isOptionEqualToValue={(option, value) => option.whse_code === value.whse_code}
                  getOptionLabel={(options: any) => options.whseLabel || options}
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={option.id}>
                        {option.whseLabel}
                      </li>
                    )
                  }}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='WHSE code'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='WHSE code'
                      color='primary'
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} mb={4}>
                <Autocomplete
                  id='item_guarantee_vendor'
                  disableClearable
                  disablePortal
                  limitTags={2}
                  fullWidth
                  disabled={whseValue === null && !listVendorIsFetch}
                  value={vendorValue}
                  options={
                    listVendorRank?.map((e: any) => ({
                      ...e,
                      vendorLabel: `${e?.vendor_code} - ${e?.vendor_name}`
                    })) || []
                  }
                  onChange={(_, values) => {
                    setValue('vendor_code', values.vendor_code)
                    setValue('vendor_name', values.vendor_name)
                    setVendorValue(values)
                    onActionGetItem(values.vendor_code)

                    setValue('item_code', '')
                    setValue('item_desc', '')
                    setValue('uom', '')
                    setValue('uoms', [])
                    setItemValue(null)
                    setUomValue(null)
                  }}
                  getOptionLabel={(options: any) => options.vendorLabel || options}
                  isOptionEqualToValue={(option, value) => option.vendor_code === value.vendor_code}
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={option.vendor_code}>
                        {option.vendorLabel}
                      </li>
                    )
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Vendor Code'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Vendor Code'
                      color='primary'
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} mb={4}>
                <Autocomplete
                  id='item_guarantee_item_code'
                  disablePortal
                  disableClearable
                  limitTags={2}
                  disabled={!!!listItem?.listItems}
                  value={itemValue}
                  options={
                    listItem?.listItems?.map((e: IListItem, idx: number) => ({
                      ...e,
                      id: idx,
                      itemLabel: `${e?.item_code} - ${e?.item_desc}`
                    })) || []
                  }
                  onChange={(_, values) => {
                    setValue('uoms', values.uoms)
                    setValue('item_code', values.item_code)
                    setValue('item_desc', values.item_desc)
                    setItemValue(values)
                    setUomValue(null)
                  }}
                  isOptionEqualToValue={(option, value) => option.item_code === value.item_code}
                  getOptionLabel={(options: any) => options.itemLabel || options}
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={option.id}>
                        {option.itemLabel}
                      </li>
                    )
                  }}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Item Code'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Item Code'
                      color='primary'
                    />
                  )}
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
                  {...register('item_desc')}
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
                    Reset
                  </LoadingButton>
                ) : (
                  <Button
                    id='mq_add_reset'
                    color='primary'
                    variant='outlined'
                    size='medium'
                    type='button'
                    onClick={onResetField}
                  >
                    Reset
                  </Button>
                )}

                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Save
                  </LoadingButton>
                ) : (
                  <Button
                    id='item_guarantee_add_save'
                    disabled={totalFields !== completedFields}
                    color='primary'
                    variant='contained'
                    size='medium'
                    type='submit'
                  >
                    Save
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    listWarehouse,
    whseValue,
    listVendorIsFetch,
    vendorValue,
    listVendorRank,
    listItem?.listItems,
    itemValue,
    register,
    uomValue,
    wathcField?.uoms,
    wathcField.crate_guarantee,
    wathcField.bottle_guarantee,
    optionList,
    isLoadingAction,
    onResetField,
    totalFields,
    completedFields,
    setValue,
    onActionGetItem
  ])

  return renderMain
}

export default FormAdd
