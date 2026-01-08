import { useCallback, useEffect, useMemo, useState } from 'react'

import { Autocomplete, Box, Button, CardHeader, Grid, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'

import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

import { IFormAddMoqMinOrder } from 'src/types'
import { Save } from '@mui/icons-material'
import { useAppSelector } from 'prpo/src/hooks/useStore'

import { CoreUtilsNumbro } from '@prpo/utils'
import { useGetListWarehouse } from 'src/hooks/moqMinimumOrder'
import useGetListVendorRank from 'src/hooks/moqMinimumOrder/useGetListVendor'
interface IProps {
  setFormData: (_val: any) => void
  isReset: boolean
  isLoadingAction: boolean
  setFormTemp: (_val: any) => void
}

export function FormAdd(props: IProps) {
  const { setFormData, isReset, isLoadingAction, setFormTemp } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Moq Minimum Order')?.payload

  const [whseCodeTemp, setWhseCodeTemp] = useState<string>('')

  const [vendorValue, setVendorValue] = useState<any>(null)
  const [whseValue, setWhseValue] = useState<any>(null)

  const getListWarehouse = useGetListWarehouse()
  const { data: listWarehouse } = getListWarehouse

  const getListVendorRank = useGetListVendorRank({
    whse_code: whseCodeTemp
  })
  const { data: listVendorRank, isFetching: listVendorIsFetch } = getListVendorRank

  const {
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: {}
  } = useForm<IFormAddMoqMinOrder>({
    defaultValues: {
      amount: 0
    }
  })

  const onSubmit = useCallback(
    (data: IFormAddMoqMinOrder) => {
      data.amount = CoreUtilsNumbro.default.unformatCurrency(data.amount)
      setFormData(data)
    },
    [setFormData]
  )

  const wathcField = watch()

  const requiredFields = [wathcField.whse_code, wathcField.vendor_code]
  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  useEffect(() => {
    if (activeTabData?.formAddState !== undefined) {
      setValue('amount', CoreUtilsNumbro.default.formatCurrency(activeTabData?.formAddState?.amount))
      setValue('vendor_code', activeTabData?.formAddState?.vendor_code)
      setValue('vendor_name', activeTabData?.formAddState?.vendor_name)
      setVendorValue(activeTabData?.formAddState?.vendorValue)
      setWhseValue(activeTabData?.formAddState?.whseValue)
      setWhseCodeTemp(activeTabData?.formAddState?.whseCodeTemp)
    }
  }, [activeTabData?.formAddState, setValue])

  const onResetField = useCallback(() => {
    reset({
      vendor_code: '',
      vendor_name: '',
      whse_code: '',
      amount: 0
    })
    setWhseValue(null)
    setVendorValue(null)
  }, [reset])

  useEffect(() => {
    if (isReset) {
      onResetField()
    }
  }, [isReset, onResetField])

  useEffect(() => {
    const data = {
      vendor_code: wathcField.vendor_code,
      vendor_name: wathcField.vendor_name,
      amount: wathcField.amount,
      vendorValue,
      whseValue,
      whseCodeTemp
    }
    setFormTemp(data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wathcField.amount, wathcField.vendor_code, wathcField.vendor_name, vendorValue, whseValue, whseCodeTemp])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader title='Form Add MOQ Minimum Order' />
          <Grid container spacing={3} paddingX={3} paddingY={5}>
            {/* WHSE code */}
            <Grid item xs={12}>
              <Autocomplete
                id='item_guarantee_whse_code'
                disablePortal
                disableClearable
                limitTags={2}
                disabled={!!!listWarehouse}
                value={whseValue}
                options={
                  listWarehouse?.map((e: any, idx: number) => ({
                    ...e,
                    id: idx,
                    whseLabel: e?.whse_code
                  })) || []
                }
                onChange={(_, values) => {
                  setWhseCodeTemp(values.whse_code)
                  setWhseValue(values)
                  setValue('whse_code', values.whse_code)

                  setValue('vendor_code', '')
                  setValue('vendor_name', '')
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

            {/* Vendor Code */}
            <Grid item xs={12}>
              <Autocomplete
                id='item_guarantee_vendor'
                disableClearable
                disablePortal
                limitTags={2}
                fullWidth
                disabled={whseValue === null && !listVendorIsFetch}
                value={vendorValue}
                options={
                  listVendorRank?.map((e: any, idx: number) => ({
                    ...e,
                    id: idx,
                    vendorLabel: `${e?.vendor_code} - ${e?.vendor_name}`
                  })) || []
                }
                onChange={(_, values) => {
                  setValue('vendor_code', values.vendor_code)
                  setValue('vendor_name', values.vendor_name)
                  setVendorValue(values)
                }}
                getOptionLabel={(options: any) => options.vendorLabel || options}
                isOptionEqualToValue={(option, value) => option.vendor_code === value.vendor_code}
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.id}>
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

            {/* Amount */}
            <Grid item xs={12}>
              <NumericFormat
                id='moq_min_order_add_amount'
                size='small'
                className='form-control'
                fullWidth
                customInput={TextField}
                thousandSeparator=','
                decimalSeparator='.'
                label='Amount'
                placeholder='Amount'
                value={CoreUtilsNumbro.default.formatCurrency(wathcField.amount?.toString())}
                onValueChange={(val: any) => {
                  setValue('amount', val.floatValue)
                }}
              />
            </Grid>

            <Grid item xs={12} md={12} mt={10}>
              <Box display={'flex'} justifyContent={'end'} gap={3}>
                <Button
                  id='moq_min_order_add_reset'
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
                    id='moq_min_order_add_save'
                    color='primary'
                    variant='contained'
                    disabled={totalFields !== completedFields}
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
    completedFields,
    handleSubmit,
    isLoadingAction,
    listVendorIsFetch,
    listVendorRank,
    listWarehouse,
    onResetField,
    onSubmit,
    setValue,
    totalFields,
    vendorValue,
    wathcField.amount,
    whseValue
  ])

  return renderMain
}

export default FormAdd
