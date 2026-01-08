import { useCallback, useEffect, useMemo, useState } from 'react'

import { Box, Button, CardHeader, Grid, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'

import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

import { useAppSelector } from 'prpo/src/hooks/useStore'

import { IFormUpdateMoqMinOrder, IListMoqMinOrder } from 'src/types'

import { Save } from '@mui/icons-material'

import { CoreUtilsNumbro } from '@prpo/utils'
import { DeleteConfirmation } from 'src/components'

interface IProps {
  dataItem: IListMoqMinOrder | undefined
  setFormData: (_val: any) => void
  actionDelete: () => void
  isLoadingAction: boolean
  setFormTemp: (_val: any) => void
}

export function FormEdit(props: IProps) {
  const { setFormData, dataItem, actionDelete, isLoadingAction, setFormTemp } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Moq Minimum Order')?.payload

  const [vendorValue, setVendorValue] = useState<string>('')

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: {}
  } = useForm<IFormUpdateMoqMinOrder>({
    defaultValues: {
      amount: 0,
      vendor_code: '',
      vendor_name: ''
    }
  })

  const onSubmit = useCallback(
    (data: IFormUpdateMoqMinOrder) => {
      data.amount = CoreUtilsNumbro.default.unformatCurrency(data.amount)
      setFormData(data)
    },
    [setFormData]
  )

  const wathcField = watch()

  useEffect(() => {
    setValue(
      'amount',
      activeTabData?.formEditState?.amount
        ? CoreUtilsNumbro.default.formatCurrency(activeTabData?.formEditState?.amount)
        : CoreUtilsNumbro.default.formatCurrency(dataItem?.amount?.toString())
    )
    setValue(
      'vendor_code',
      activeTabData?.formEditState?.vendor_code ? activeTabData?.formEditState?.vendor_code : dataItem?.vendor_code
    )
    setValue(
      'vendor_name',
      activeTabData?.formEditState?.vendor_name ? activeTabData?.formEditState?.vendor_name : dataItem?.vendor_name
    )
    setValue(
      'whse_code',
      activeTabData?.formEditState?.whse_code ? activeTabData?.formEditState?.whse_code : dataItem?.whse_code
    )
    setVendorValue(
      activeTabData?.formEditState?.vendor_code
        ? `${activeTabData?.formEditState?.vendor_code} - ${activeTabData?.formEditState?.vendor_name}`
        : `${dataItem?.vendor_code} - ${dataItem?.vendor_name}`
    )
  }, [
    activeTabData?.formEditState?.amount,
    activeTabData?.formEditState?.qty,
    activeTabData?.formEditState?.uom,
    activeTabData?.formEditState?.vendor_code,
    activeTabData?.formEditState?.vendor_name,
    activeTabData?.formEditState?.whse_code,
    dataItem?.amount,
    dataItem?.vendor_code,
    dataItem?.vendor_name,
    dataItem?.whse_code,
    setValue
  ])

  useEffect(() => {
    const data = {
      vendor_code: wathcField.vendor_code,
      vendor_name: wathcField.vendor_name,
      whse_code: wathcField.whse_code,
      amount: wathcField.amount
    }
    setFormTemp(data)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wathcField.amount, wathcField.vendor_code, wathcField.vendor_name])

  const renderMain = useMemo(() => {
    return (
      <>
        <CardHeader title='Form Edit MOQ Minimum Order' />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3} paddingX={3} paddingY={5}>
            {/* WHSE code */}
            <Grid item xs={12}>
              <Grid item xs={12}>
                <TextField
                  id='moq_min_order_edit_whse_code'
                  label='WHSE code'
                  type='text'
                  size='small'
                  disabled
                  fullWidth
                  value={dataItem?.whse_code}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='primary'
                />
              </Grid>
            </Grid>

            <Grid item xs={12}>
              {/* Vendor */}
              <Grid item xs={12}>
                <TextField
                  id='moq_min_order_edit_vendor_code'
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
            </Grid>

            <Grid item xs={12}>
              <Grid container spacing={3} mb={3}>
                {/* Amount */}
                <Grid item xs={12}>
                  <NumericFormat
                    id='moq_min_order_edit_amount'
                    size='small'
                    className='form-control'
                    fullWidth
                    customInput={TextField}
                    thousandSeparator=','
                    decimalSeparator='.'
                    label='Amount'
                    placeholder='Amount'
                    {...register('amount')}
                    value={CoreUtilsNumbro.default.formatCurrency(wathcField.amount?.toString())}
                    onValueChange={(val: any) => {
                      setValue('amount', val.floatValue)
                    }}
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
                    id='moq_min_order_edit_delete'
                    color='error'
                    variant='contained'
                    size='medium'
                    onClick={toggleModalDelete}
                  >
                    Delete
                  </Button>
                )}

                {/* btn update */}
                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Update
                  </LoadingButton>
                ) : (
                  <Button
                    id='moq_min_order_edit_update'
                    color='primary'
                    variant='contained'
                    size='medium'
                    type='submit'
                  >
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
          onDeleteData={actionDelete}
        />
      </>
    )
  }, [
    actionDelete,
    dataItem,
    handleSubmit,
    isLoadingAction,
    onSubmit,
    openModalDelete,
    register,
    setValue,
    toggleModalDelete,
    vendorValue,
    wathcField.amount
  ])

  return renderMain
}

export default FormEdit
