import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Box,
  FormHelperText,
  Autocomplete,
  debounce
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { Dropzone } from 'src/components'
import { IPropsCoinsAdjustment } from 'src/types'
import * as Utils from '@backoffice/utils'
import { useAddCoinsAdjustment, useFindCustomer, useGetListProgramCoins } from 'src/hook'
import { NumericFormat } from 'react-number-format'
import { get, size } from 'lodash'

const style = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  }
}

export function AddAdjustmentCoins() {
  //query
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddCoinsAdjustment()
  const { data: listProgram } = useGetListProgramCoins()
  const [searchCustomer, setSearchCustomer] = useState('')
  const { data: dataCustomer } = useFindCustomer({ search: searchCustomer })

  //state
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [programId, setProgramId] = useState<string>('')
  const [customerNames, setCustomerNames] = useState<any>('')

  useEffect(() => {
    if (size(searchCustomer) > 5) {
      setCustomerNames(dataCustomer?.data?.memberName)
    } else {
      setCustomerNames('')
    }
  }, [dataCustomer?.data, searchCustomer])

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsCoinsAdjustment>({
    defaultValues: {
      memberCode: '',
      name: '',
      coinAdjustmentType: '',
      coinsAdjustment: null,
      coinId: '',
      reason: '',
      linkDocument: ''
    }
  })

  const watchState = watch()

  const renderOptionsProgram = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const debouncedOnSearch = debounce((search: string) => {
    if (size(search) > 5) {
      setSearchCustomer(search)
    } else {
      setSearchCustomer('')
    }
  }, 1000)

  const onSubmit = useCallback(
    (val: IPropsCoinsAdjustment) => {
      if (!linkDocument) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Document Required'
          })
        )
      } else if (!customerNames) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'User Not Found'
          })
        )
      } else {
        try {
          mutation.mutate(
            {
              coinId: programId,
              memberCode: val.memberCode,
              name: customerNames,
              coinAdjustmentType: val.coinAdjustmentType,
              coinsAdjustment: val.coinsAdjustment,
              reason: val.reason,
              linkDocument: linkDocument?.data?.data?.link ?? null
            },
            {
              onSuccess(data: any) {
                if (data) {
                  router.push(`/coins-adjustment`)
                  reset({
                    memberCode: '',
                    name: '',
                    coinAdjustmentType: '',
                    coinsAdjustment: null,
                    coinId: '',
                    reason: '',
                    linkDocument: ''
                  })
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add Coins Adjustment'
                    })
                  )
                }
              },
              onError(err) {
                console.log('err>>response>>submit', err)
              }
            }
          )
        } catch (error) {
          console.log('err>>response>>submit', error)
        }
      }
    },
    [dispatch, linkDocument, mutation, customerNames, programId, reset, router]
  )

  const RenderForm = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en'>
            Loyalty Program
          </Link>
          <Link underline='hover' color='inherit' href='/en/coins-adjustment'>
            Coins Adjustment
          </Link>
          <Typography color='text.primary'>Add Coins Adjustment</Typography>
        </Breadcrumbs>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add Coins Adjustment' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Member Code'
                    fullWidth
                    id='outlined-search'
                    onChange={e => {
                      debouncedOnSearch(e.target.value)
                      setValue('memberCode', e.target.value)
                    }}
                    required
                    placeholder='Enter Member Code'
                    color='error'
                    error={get(errors, 'memberCode.message', '') === '' ? false : true}
                    helperText={get(errors, 'memberCode.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Customer Name'
                    fullWidth
                    disabled
                    sx={style}
                    InputLabelProps={{ shrink: true }}
                    value={customerNames}
                    id='outlined-search'
                    placeholder='Enter Customer Name'
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listProgram || []}
                    onChange={(_, value) => {
                      setProgramId(value?.id), clearErrors('coinId')
                    }}
                    renderOption={renderOptionsProgram}
                    getOptionLabel={(options: any) => options.name}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('coinId', {
                          required: 'This is required'
                        })}
                        className='form-control'
                        placeholder='Choose Coins Program'
                        size='small'
                        color='error'
                        label='Coins Program'
                        error={get(errors, 'coinId.message', '') === '' ? false : true}
                        helperText={get(errors, 'coinId.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Adjustment</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                    >
                      <FormControlLabel
                        value={'ADDITION'}
                        control={
                          <Radio
                            size='small'
                            {...register('coinAdjustmentType', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Addition'
                      />
                      <FormControlLabel
                        value={'DEDUCTION'}
                        control={
                          <Radio
                            size='small'
                            {...register('coinAdjustmentType', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Deduction'
                      />
                    </RadioGroup>
                    {errors?.coinAdjustmentType && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.coinAdjustmentType?.message}</>
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <NumericFormat
                    size='small'
                    label='Amount'
                    {...register('coinsAdjustment', {
                      required: 'This is required',
                      min: {
                        value: 1,
                        message: 'Minimum Value Is 1'
                      }
                    })}
                    isAllowed={values => {
                      if (values?.value === '-') {
                        return false
                      } else {
                        if (values?.value?.includes(',')) {
                          return false
                        }
                        if (values?.value?.includes('.')) {
                          return false
                        }
                        return true
                      }
                    }}
                    placeholder='Amount'
                    customInput={TextField}
                    onValueChange={val => {
                      setValue('coinsAdjustment', val.floatValue), clearErrors('coinsAdjustment')
                    }}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    error={get(errors, 'coinsAdjustment.message', '') === '' ? false : true}
                  />
                  {errors?.coinsAdjustment && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.coinsAdjustment?.message}</>
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    label='Reason'
                    placeholder='Enter Reason'
                    id='textarea-outlined-static'
                    {...register('reason', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'reason.message', '') === '' ? false : true}
                    helperText={get(errors, 'reason.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Document</Typography>
                  <Dropzone setLinkImage={setLinkDocument} linkImage={linkDocument} disabled={false} />
                </Grid>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    mt: '26px'
                  }}
                >
                  <Box
                    sx={{
                      pl: 5,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 3
                    }}
                  >
                    <Button
                      size='medium'
                      type='submit'
                      variant='contained'
                      disabled={mutation?.isLoading || !customerNames}
                    >
                      Process
                    </Button>
                    <Button
                      size='medium'
                      variant='outlined'
                      color='secondary'
                      disabled={mutation?.isLoading}
                      onClick={() => {
                        reset({
                          memberCode: '',
                          name: '',
                          coinAdjustmentType: '',
                          coinsAdjustment: null,
                          coinId: '',
                          reason: '',
                          linkDocument: ''
                        })
                        router.push(`/coins-adjustment`)
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    errors,
    watchState?.coinAdjustmentType,
    customerNames,
    listProgram,
    register,
    linkDocument,
    mutation?.isLoading,
    debouncedOnSearch,
    setValue,
    clearErrors,
    reset,
    router
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddAdjustmentCoins
