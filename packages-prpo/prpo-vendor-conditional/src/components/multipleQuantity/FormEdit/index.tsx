import { useCallback, useEffect, useMemo, useState } from 'react'

import { Box, Button, CardHeader, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'

import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

import { useAppSelector } from 'prpo/src/hooks/useStore'

import {
  FormAddMultipleQuantity,
  FormEditMultipleQuantity,
  IListItem,
  IListMultipleQuantity,
  IListVendor
} from 'src/types'

import { get } from 'lodash'

import moment from 'moment'
import { Save } from '@mui/icons-material'
import { DeleteConfirmation } from 'src/components'

interface IProps {
  dataItem: IListMultipleQuantity | undefined
  listVendor: IListVendor[] | undefined
  listItem: IListItem[] | undefined
  setFormData: (_val: any) => void
  actionDelete: () => void
  isLoadingAction: boolean
  setFormTemp: (_val: any) => void
}

export function FormEdit(props: IProps) {
  const { setFormData, listVendor, listItem, dataItem, actionDelete, isLoadingAction, setFormTemp } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Multiple Quantity')?.payload

  const [vendorValue, setVendorValue] = useState<string>('')
  const [itemValue, setItemValue] = useState<string>('')
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const listItemSelected = listItem?.find((e: IListItem) => e.item_code === dataItem?.item_code)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<FormAddMultipleQuantity>({
    defaultValues: {
      min_order: 0,
      startdate: '',
      enddate: '',
      item_code: '',
      item_name: '',
      uom_min: undefined,
      UoM: [],
      vendor_code: '',
      vendor_name: ''
    }
  })

  const onSubmit = useCallback(
    (data: FormEditMultipleQuantity) => {
      delete data.UoM
      setFormData(data)
    },
    [setFormData]
  )

  const wathcField = watch()

  useEffect(() => {
    setValue(
      'startdate',
      moment(
        activeTabData?.formEditState?.startdate ? activeTabData?.formEditState?.startdate : dataItem?.start_date
      ).format('YYYY-MM-DD')
    )
    setValue(
      'enddate',
      moment(activeTabData?.formEditState?.enddate ? activeTabData?.formEditState?.enddate : dataItem?.end_date).format(
        'YYYY-MM-DD'
      )
    )
    setValue(
      'min_order',
      activeTabData?.formEditState?.min_order ? activeTabData?.formEditState?.min_order : dataItem?.min_order
    )
    setValue('UoM', activeTabData?.formEditState?.UoM ? activeTabData?.formEditState?.UoM : listItemSelected?.uoms)
    setValue(
      'uom_min',
      activeTabData?.formEditState?.uom_min ? activeTabData?.formEditState?.uom_min : dataItem?.uom_min
    )
    setValue(
      'item_name',
      activeTabData?.formEditState?.item_name ? activeTabData?.formEditState?.item_name : dataItem?.item_name
    )
    setValue(
      'item_code',
      activeTabData?.formEditState?.item_code ? activeTabData?.formEditState?.item_code : dataItem?.item_code
    )
    setValue(
      'vendor_code',
      activeTabData?.formEditState?.vendor_code ? activeTabData?.formEditState?.vendor_code : dataItem?.vendor_code
    )
    setValue(
      'vendor_name',
      activeTabData?.formEditState?.vendor_name ? activeTabData?.formEditState?.vendor_name : dataItem?.vendor_name
    )
    setItemValue(
      activeTabData?.formEditState?.itemValue
        ? activeTabData?.formEditState?.itemValue
        : dataItem?.item_code + ' - ' + dataItem?.item_name
    )
    setVendorValue(
      activeTabData?.formEditState?.vendor_code
        ? `${activeTabData?.formEditState?.vendor_code} - ${activeTabData?.formEditState?.vendor_name}`
        : `${dataItem?.vendor_code} - ${dataItem?.vendor_name}`
    )
  }, [
    dataItem,
    setValue,
    setItemValue,
    activeTabData?.formEditState?.startdate,
    activeTabData?.formEditState?.UoM,
    activeTabData?.formEditState?.multiply,
    activeTabData?.formEditState?.enddate,
    activeTabData?.formEditState?.min_order,
    activeTabData?.formEditState?.uom_min,
    activeTabData?.formEditState?.item_name,
    activeTabData?.formEditState?.item_code,
    activeTabData?.formEditState?.vendor_code,
    activeTabData?.formEditState?.vendor_name,
    activeTabData?.formEditState?.itemValue,
    listItemSelected?.uoms
  ])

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
      vendor_name: wathcField.vendor_name
    }
    setFormTemp(data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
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
        <CardHeader title='Form Edit Multiple Quantity' />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5} paddingX={3} paddingY={5}>
            <Grid item xs={12} md={6}>
              {/* Vendor */}
              <Grid item xs={12} mb={3}>
                <TextField
                  id='mq_edit_vendor_code'
                  label='Vendor Code'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  value={vendorValue}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>

              {/* Item Code */}
              <Grid item xs={12} mb={3}>
                <TextField
                  id='mq_edit_item_code'
                  label='Item Code'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  {...register('item_code')}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>

              {/* Item Desc */}
              <Grid item xs={12} mb={3}>
                <TextField
                  id='mq_edit_item_desc'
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
                    disabled
                    id='mq_edit_min_order'
                    size='small'
                    className='form-control'
                    fullWidth
                    customInput={TextField}
                    label='Multiple QTY'
                    placeholder='Multiple QTY'
                    {...register('min_order')}
                    value={wathcField.min_order ? wathcField.min_order : 0}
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
                      id='mq_edit_order_type'
                      value={wathcField.uom_min ? wathcField.uom_min : ' '}
                      size='small'
                      label='UoM'
                      disabled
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
                    disabled
                    id='mq_edit_start_date'
                    label='Start Date'
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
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
                    disabled
                    id='mq_edit_end_date'
                    label='End Date'
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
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
                {/* btn delete */}
                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Delete
                  </LoadingButton>
                ) : (
                  <Button
                    id='mq_edit_delete'
                    color='error'
                    variant='contained'
                    size='medium'
                    onClick={toggleModalDelete}
                    disabled={itemValue === ''}
                  >
                    Delete
                  </Button>
                )}

                {/* btn update */}
                {/* {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Update
                  </LoadingButton>
                ) : (
                  <Button
                    id='mq_edit_update'
                    color='primary'
                    variant='contained'
                    size='medium'
                    type='submit'
                    disabled={itemValue === ''}
                  >
                    Update
                  </Button>
                )} */}
              </Box>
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
    actionDelete,
    dataItem,
    errors,
    handleSubmit,
    isLoadingAction,
    itemValue,
    onSubmit,
    openModalDelete,
    register,
    setValue,
    toggleModalDelete,
    vendorValue,
    wathcField?.UoM,
    wathcField.min_order,
    wathcField.uom_min
  ])

  return renderMain
}

export default FormEdit
