import { ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react'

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
import { NumericFormat } from 'react-number-format'
import { debounce, get } from 'lodash'

import { FormAddMultipleQuantity, IListItem, IListVendor } from 'src/types'
import { Save } from '@mui/icons-material'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import moment from 'moment'

interface IProps {
  listVendor: IListVendor[] | undefined
  listItem: IListItem[] | undefined
  setFormData: (_val: any) => void
  searchItem: (_val: any) => void
  vendorCode: (_val: any) => void
  isReset: boolean
  isLoadingAction: boolean
  setFormTemp: (_val: any) => void
}

export function FormAdd(props: IProps) {
  const { setFormData, listVendor, listItem, searchItem, isReset, isLoadingAction, setFormTemp, vendorCode } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Multiple Quantity')?.payload

  const [vendorValue, setVendorValue] = useState<any>()
  const [itemValue, setItemValue] = useState<any>()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm<FormAddMultipleQuantity>({
    defaultValues: {
      min_order: 0
    }
  })

  const onSubmit = useCallback(
    (data: FormAddMultipleQuantity) => {
      delete data.UoM
      setFormData(data)
    },
    [setFormData]
  )

  const wathcField = watch()

  const handleItemSearch = debounce((value: string) => {
    searchItem(value)
  }, 1000)

  useEffect(() => {
    if (activeTabData?.formAddState !== undefined) {
      setValue('startdate', activeTabData?.formAddState?.startdate)
      setValue('enddate', activeTabData?.formAddState?.enddate)
      setValue('item_code', activeTabData?.formAddState?.item_code)
      setValue('item_name', activeTabData?.formAddState?.item_name)
      setValue('min_order', activeTabData?.formAddState?.min_order)
      setValue('uom_min', activeTabData?.formAddState?.uom_min)
      setValue('vendor_code', activeTabData?.formAddState?.vendor_code)
      setValue('vendor_name', activeTabData?.formAddState?.vendor_name)
      setValue('UoM', activeTabData?.formAddState?.UoM)
      setVendorValue(activeTabData?.formAddState?.vendorValue)
      setItemValue(activeTabData?.formAddState?.itemValue)
    }
  }, [activeTabData?.formAddState, setValue])

  const onResetField = useCallback(() => {
    reset({
      min_order: 0,
      startdate: '',
      enddate: '',
      item_code: '',
      item_name: '',
      uom_min: undefined,
      UoM: [],
      vendor_code: '',
      vendor_name: ''
    })
    setItemValue(undefined)
    setVendorValue(undefined)
  }, [reset])

  const onResetItemField = useCallback(() => {
    reset({
      item_code: '',
      item_name: '',
      uom_min: undefined,
      UoM: []
    })
    setItemValue(undefined)
  }, [reset])

  useEffect(() => {
    if (isReset) {
      onResetField()
    }
  }, [isReset, onResetField])

  useEffect(() => {
    const data = {
      min_order: wathcField.min_order,
      startdate: wathcField.startdate,
      enddate: wathcField.enddate,
      item_code: wathcField.item_code,
      item_name: wathcField.item_name,
      uom_min: wathcField.uom_min,
      UoM: wathcField.UoM,
      vendor_code: wathcField.vendor_code,
      vendor_name: wathcField.vendor_name,
      vendorValue,
      itemValue
    }
    setFormTemp(data)
    vendorCode(wathcField.vendor_code)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    itemValue,
    vendorValue,
    wathcField.UoM,
    wathcField.enddate,
    wathcField.item_code,
    wathcField.item_name,
    wathcField.min_order,
    wathcField.startdate,
    wathcField.uom_min,
    wathcField.vendor_code,
    wathcField.vendor_name
  ])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader title='Form Add Multiple Quantity' />
          <Grid container spacing={3} paddingX={3} paddingY={5}>
            <Grid item xs={12} md={6}>
              {/* Vendor */}
              <Grid item xs={12} mb={3}>
                <Autocomplete
                  disableClearable
                  limitTags={2}
                  id='mq_add_vendor_code'
                  fullWidth
                  options={(listVendor as IListVendor[]) || []}
                  onChange={(_, values) => {
                    setVendorValue(values)
                    setValue('vendor_code', values?.vendor_code)
                    setValue('vendor_name', values?.vendor_name)

                    if (itemValue !== undefined) {
                      onResetItemField()
                    }
                  }}
                  getOptionLabel={(options: IListVendor) => `${options.vendor_code} - ${options.vendor_name}`}
                  isOptionEqualToValue={(option, value) => option.vendor_code === value.vendor_code}
                  value={
                    vendorValue
                      ? vendorValue
                      : {
                          vendor_code: '',
                          vendor_name: ''
                        }
                  }
                  renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<IListVendor>) => {
                    return (
                      <li {...props} key={option.vendor_code}>
                        {option.vendor_code} - {option.vendor_name}
                      </li>
                    )
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Vendor'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Vendor'
                      color='primary'
                    />
                  )}
                />
              </Grid>

              {/* Item Code */}
              <Grid item xs={12} mb={3}>
                <Autocomplete
                  disableClearable
                  disablePortal
                  id='mq_add_item_code'
                  options={listItem?.map((e: IListItem) => `${e?.item_code} - ${e?.item_desc}`) || []}
                  value={itemValue ?? ' - '}
                  onChange={(e: any, values: any) => {
                    const itemSelected = listItem?.find((e: IListItem) => e?.item_code === values?.split(' - ')[0])
                    setItemValue(values)
                    setValue('item_code', itemSelected?.item_code)
                    setValue('item_name', itemSelected?.item_desc)
                    setValue('UoM', itemSelected?.uoms)
                    setValue('uom_min', itemSelected?.base_uom)
                  }}
                  onChangeCapture={(e: ChangeEvent<HTMLInputElement>) => {
                    handleItemSearch(e.target.value)
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      label='Item Code'
                      className='form-control'
                      placeholder='Item Code'
                      size='small'
                      color='primary'
                    />
                  )}
                />
              </Grid>

              {/* Item Desc */}
              <Grid item xs={12} mb={3}>
                <TextField
                  id='mq_add_item_desc'
                  label='Item Desc'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  {...register('item_name')}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>
            </Grid>

            <Grid item xs={12} md={6}>
              <Grid container spacing={3} mb={3}>
                {/* QTY */}
                <Grid item xs={6} md={12}>
                  <NumericFormat
                    id='mq_add_min_order'
                    size='small'
                    className='form-control'
                    fullWidth
                    customInput={TextField}
                    label='Multiple QTY'
                    placeholder='Multiple QTY'
                    value={wathcField.min_order}
                    onValueChange={(val: any) => {
                      setValue('min_order', val.floatValue)
                    }}
                  />
                </Grid>

                {/* UoM */}
                <Grid item xs={6} md={12}>
                  <FormControl fullWidth>
                    <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                    <Select
                      id='mq_add_order_type'
                      value={wathcField.uom_min ? wathcField.uom_min : ' '}
                      size='small'
                      label='UoM'
                      disabled={wathcField.uom_min === undefined}
                      onChange={e => {
                        setValue('uom_min', e.target.value)
                      }}
                    >
                      {wathcField?.UoM?.map((item: any, idx: any) => (
                        <MenuItem key={idx} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Start Date */}
                <Grid item xs={6} md={6}>
                  <TextField
                    id='mq_add_start_date'
                    label='Start Date'
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    InputProps={{
                      inputProps: {
                        max: moment(wathcField.enddate).format('YYYY-MM-DD')
                      }
                    }}
                    placeholder='Start Date'
                    color='primary'
                    {...register('startdate', {
                      required: 'This is required.'
                    })}
                    error={get(errors, 'startdate.message', '') === '' ? false : true}
                    helperText={get(errors, 'startdate.message', undefined)}
                  />
                </Grid>

                {/* End Date */}
                <Grid item xs={6} md={6}>
                  <TextField
                    id='mq_add_end_date'
                    label='End Date'
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    InputProps={{
                      inputProps: {
                        min: moment(wathcField.startdate).format('YYYY-MM-DD')
                      }
                    }}
                    placeholder='End Date'
                    color='primary'
                    {...register('enddate', {
                      required: 'This is required.'
                    })}
                    error={get(errors, 'enddate.message', '') === '' ? false : true}
                    helperText={get(errors, 'enddate.message', undefined)}
                  />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} md={12} mt={10}>
              <Box display={'flex'} justifyContent={'end'} gap={3}>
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
                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Save
                  </LoadingButton>
                ) : (
                  <Button
                    id='mq_add_save'
                    color='primary'
                    variant='contained'
                    size='medium'
                    type='submit'
                    disabled={vendorValue === undefined || itemValue === undefined}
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
    listVendor,
    vendorValue,
    listItem,
    itemValue,
    register,
    wathcField.min_order,
    wathcField.uom_min,
    wathcField?.UoM,
    wathcField.enddate,
    wathcField.startdate,
    errors,
    onResetField,
    isLoadingAction,
    setValue,
    onResetItemField,
    handleItemSearch
  ])

  return renderMain
}

export default FormAdd
