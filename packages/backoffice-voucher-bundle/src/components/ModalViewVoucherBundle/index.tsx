import React, { useCallback, useEffect, useMemo, useState, useContext } from 'react'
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
import { useRouter } from 'next/router'
import * as Utils from '@backoffice/utils'
import { NumericFormat } from 'react-number-format'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onSubmitEditBundle: (_val: IPropsBundle) => void
  data: any
  bundles: any
  dataOptions: any
}

export function ModalViewBundle(props: IProps) {
  const { openModal, toggle, onSubmitEditBundle, data, dataOptions, bundles } = props
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const [paramsVoucherId, setParamsVoucherId] = useState<any>(-99)
  const { data: listVoucherCode } = useGetListVoucherCode()
  const [paramsTransactionType, setParamsTransactionType] = useState<any>('')
  const [paramsVoucherName, setParamsVoucherName] = useState<any>('')
  const [paramsVoucherCode, setParamsVoucherCode] = useState<any>('')
  const [paramsVoucherType, setParamsVoucherType] = useState<any>('')
  const [options, setOptions] = useState<any>([])
  const [submitData, setSubmitData] = useState<boolean>(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsBundle>()

  const stateWatch = watch()

  useEffect(() => {
    setSubmitData(false)
    if (openModal && !isEmpty(data?.original) && !isEmpty(dataOptions)) {
      setValue('voucherId', data?.original?.voucherId)
      setValue('voucherName', data?.original?.voucherName)
      setValue('waitingPeriodValue', data?.original?.waitingPeriodValue)
      setValue('position', data?.index + 1)
      setParamsTransactionType(data?.original?.transactionType)
      setParamsVoucherName(data?.original?.voucherName)
      setParamsVoucherCode(data?.original?.voucherCode)
      setParamsVoucherType(data?.original?.voucherType)
      setOptions(dataOptions.filter((ad: any) => bundles.every((fd: any) => fd.voucherId !== ad.voucherId)))
      return
    }
  }, [data?.original, data?.index, openModal, reset, setValue, dataOptions, bundles])

  const onSubmit = useCallback(
    (val: IPropsBundle) => {
      setSubmitData(true)
      onSubmitEditBundle({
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
        waitingPeriod: null,
        waitingPeriodValue: null,
        position: null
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
    [
      onSubmitEditBundle,
      paramsVoucherType,
      dispatch,
      reset,
      paramsTransactionType,
      paramsVoucherName,
      paramsVoucherCode
    ]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Edit Voucher Bundle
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
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      getOptionLabel={(options: any) => options.voucherCode || options}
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
                      // defaultValue={
                      //   options &&
                      //   options[options?.findIndex((x: any) => x?.voucherCode === data?.original?.voucherCode) ?? 0]
                      // }
                      value={paramsVoucherCode}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          required
                          className='form-control'
                          placeholder='Choose Voucher ID'
                          InputLabelProps={{ shrink: true }}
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
                      color='error'
                      error={get(errors, 'transactionType.message', '') === '' ? false : true}
                      helperText={get(errors, 'transactionType.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Voucher Name'
                      id='outlined-search'
                      fullWidth
                      disabled
                      placeholder='Enter Voucher Name'
                      value={paramsVoucherName}
                      InputLabelProps={{ shrink: true }}
                      color='error'
                      error={get(errors, 'voucherName.message', '') === '' ? false : true}
                      helperText={get(errors, 'voucherName.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Waiting Period'
                      {...register('waitingPeriodValue', {
                        required: 'This Is Required'
                      })}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      value={stateWatch.waitingPeriodValue}
                      placeholder='Waiting Period'
                      customInput={TextField}
                      InputLabelProps={{ shrink: true }}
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
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Voucher Position'
                      {...register('position', {
                        required: 'This Is Required'
                      })}
                      disabled
                      value={stateWatch.position}
                      placeholder='Voucher Position'
                      InputLabelProps={{ shrink: true }}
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
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button size='large' disabled={submitData} type='submit' variant='contained'>
                    Submit
                  </Button>
                )}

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
    toggle,
    handleSubmit,
    onSubmit,
    options,
    ability,
    router.pathname,
    paramsVoucherCode,
    paramsTransactionType,
    errors,
    paramsVoucherName,
    register,
    stateWatch.waitingPeriodValue,
    stateWatch.position,
    submitData,
    setValue
  ])

  return renderMain
}

export default ModalViewBundle
