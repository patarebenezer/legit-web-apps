import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormHelperText,
  Grid,
  InputAdornment,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { IPropsBundle } from 'src/types'
import { get, isEmpty } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useGetListVoucherCode } from 'src/hook'
import { NumericFormat } from 'react-number-format'
import * as Utils from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onSubmitAddBundle: (_val: IPropsBundle) => void
  bundles: any
  dataOptions: any
}

export function ModalAddBundle(props: IProps) {
  const { openModal, toggle, onSubmitAddBundle, bundles, dataOptions } = props
  const dispatch = useAppDispatch()
  const [paramsTransactionType, setParamsTransactionType] = useState<any>('')
  const [paramsVoucherName, setParamsVoucherName] = useState<any>('')
  const [paramsVoucherCode, setParamsVoucherCode] = useState<any>('')
  const [paramsVoucherType, setParamsVoucherType] = useState<any>('')
  const [options, setOptions] = useState<any>([])
  const { data: listVoucherCode, refetch } = useGetListVoucherCode()
  const [submitData, setSubmitData] = useState<boolean>(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsBundle>({
    defaultValues: {
      voucherId: null,
      voucherName: null,
      waitingPeriod: null,
      waitingPeriodValue: null,
      position: null,
      bundleId: null
    }
  })

  const stateWatch = watch()

  useEffect(() => {
    setSubmitData(false)
    if (openModal && !isEmpty(dataOptions)) {
      // setOptions(
      //   bundles?.length > 0
      //     ? listVoucherCode.filter((el: any) => {
      //         return bundles.some((f: any) => {
      //           return f.voucherId !== el.voucherId && f.voucherId !== el.voucherId
      //         })
      //       })
      //     : listVoucherCode
      // )
      setOptions(dataOptions.filter((ad: any) => bundles.every((fd: any) => fd.voucherId !== ad.voucherId)))
      // setOptions(
      //   bundles?.length > 0
      //     ? listVoucherCode.filter((e: { voucherId: string }) =>
      //         bundles?.find((f: { voucherId: string }) => e?.voucherId !== f?.voucherId)
      //       )
      //     : listVoucherCode
      // )
    }
    reset({
      voucherId: null,
      voucherCode: null,
      waitingPeriod: null,
      waitingPeriodValue: null,
      position: null,
      bundleId: null
    })
    setParamsVoucherName('')
    setParamsVoucherCode('')
    setParamsTransactionType('')
    setParamsVoucherType('')
  }, [openModal, reset, dataOptions, bundles])

  const onSubmit = useCallback(
    (val: IPropsBundle) => {
      setSubmitData(true)
      onSubmitAddBundle({
        voucherId: val?.voucherId,
        waitingPeriodValue: val?.waitingPeriodValue,
        waitingPeriod: 'HOURS',
        position: val?.position,
        transactionType: paramsTransactionType,
        voucherName: paramsVoucherName,
        voucherCode: paramsVoucherCode,
        voucherType: paramsVoucherType
      })
      reset({
        voucherId: null,
        voucherName: null,
        waitingPeriod: null,
        waitingPeriodValue: null,
        position: null,
        bundleId: null
      })
      setParamsVoucherName('')
      setParamsVoucherCode('')
      setParamsTransactionType('')
      setParamsVoucherType('')
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Add Voucher Bundling'
        })
      )
    },
    [onSubmitAddBundle, dispatch, paramsTransactionType, paramsVoucherType, paramsVoucherCode, paramsVoucherName, reset]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Voucher Bundle
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={options || []}
                      getOptionLabel={(options: any) => options.voucherCode}
                      onChange={(_, value) => {
                        if (value !== null) {
                          setValue('voucherId', value?.voucherId)
                          setParamsVoucherName(value?.voucherName)
                          setParamsVoucherCode(value?.voucherCode)
                          setParamsTransactionType(value?.transactionType)
                          setParamsVoucherType(value?.voucherType)
                        } else {
                          setValue('voucherId', null)
                          setParamsVoucherName('')
                          setParamsVoucherCode('')
                          setParamsTransactionType('')
                          setParamsVoucherType('')
                        }
                      }}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          required
                          className='form-control'
                          placeholder='Choose Voucher ID'
                          size='small'
                          color='error'
                          label='Voucher ID '
                          error={get(errors, 'voucherId.message', '') === '' ? false : true}
                          helperText={get(errors, 'voucherId.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Transaction Type'
                      id='outlined-search'
                      fullWidth
                      disabled
                      InputLabelProps={{ shrink: true }}
                      placeholder='Enter Transaction Type'
                      value={paramsTransactionType.replace('_', ' ')}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Voucher Name'
                      id='outlined-search'
                      InputLabelProps={{ shrink: true }}
                      fullWidth
                      disabled
                      placeholder='Enter Voucher Name'
                      value={paramsVoucherName}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Waiting Period'
                      required
                      value={stateWatch.waitingPeriodValue}
                      placeholder='Waiting Period'
                      customInput={TextField}
                      onValueChange={val => setValue('waitingPeriodValue', val.floatValue)}
                      thousandSeparator='.'
                      decimalSeparator=','
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <Typography
                              sx={{
                                color: '#9ea0ab'
                              }}
                            >
                              Hours
                            </Typography>
                          </InputAdornment>
                        )
                      }}
                      fullWidth
                      color='error'
                      error={get(errors, 'waitingPeriodValue.message', '') === '' ? false : true}
                    />
                    {errors?.waitingPeriodValue && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.waitingPeriodValue?.message}</>
                      </FormHelperText>
                    )}
                  </Grid>
                  {/* <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Voucher Position'
                      {...register('position', {
                        required: 'This Is Required'
                      })}
                      value={stateWatch.position}
                      placeholder='Voucher Position'
                      customInput={TextField}
                      onValueChange={val => setValue('position', val.floatValue)}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      color='error'
                      error={get(errors, 'position.message', '') === '' ? false : true}
                    />
                    {errors?.position && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.position?.message}</>
                      </FormHelperText>
                    )}
                  </Grid> */}
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' disabled={submitData} type='submit' variant='contained'>
                  Submit
                </Button>
                <Button size='large' disabled={submitData} color='secondary' variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    openModal,
    submitData,
    toggle,
    handleSubmit,
    onSubmit,
    errors,
    setValue,
    paramsTransactionType,
    paramsVoucherName,
    // stateWatch.position,
    stateWatch.waitingPeriodValue,
    options
  ])

  return renderMain
}

export default ModalAddBundle
