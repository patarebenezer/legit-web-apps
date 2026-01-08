import React, { useCallback, useMemo, useState, useEffect, useContext } from 'react'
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
import {
  useUpdateCoinsAdjustment,
  useFindCustomer,
  useGetDetailCoinsAdjustment,
  useGetListProgramCoins
} from 'src/hook'
import { isEmpty, get, size } from 'lodash'
import { NumericFormat } from 'react-number-format'
import LinearProgress from '@mui/material/LinearProgress'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  coinId: string
  status: string
}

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

export function EditCoinAdjustment(props: IProps) {
  const { coinId, status } = props
  //query
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const mutation = useUpdateCoinsAdjustment({ coinId })
  const { data: dataDetail } = useGetDetailCoinsAdjustment({ coinId })
  const { data: listProgram } = useGetListProgramCoins()
  const [searchCustomer, setSearchCustomer] = useState('')
  const { data: dataCustomer } = useFindCustomer({ search: searchCustomer })

  //state
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [programId, setProgramId] = useState<string>('')
  const [adjustment, setAdjustment] = useState<string>('')
  const [customerNames, setCustomerNames] = useState<any>('')

  const debouncedOnSearch = debounce((search: string) => {
    if (size(search) > 5) {
      setSearchCustomer(search)
    } else {
      setSearchCustomer('')
    }
  }, 1000)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsCoinsAdjustment>()

  const watchState = watch()

  useEffect(() => {
    if (size(searchCustomer) > 5) {
      setCustomerNames(dataCustomer?.data?.memberName)
    } else {
      setCustomerNames('')
    }
  }, [searchCustomer, dataCustomer?.data])

  useEffect(() => {
    if (!isEmpty(dataDetail?.data || listProgram !== undefined)) {
      setValue('memberCode', dataDetail?.data?.memberCode)
      setValue('name', dataDetail?.data?.name)
      setValue('coinAdjustmentType', dataDetail?.data?.type)
      setValue('coinsAdjustment', dataDetail?.data?.coinsAdjustment)
      setValue('coinId', dataDetail?.data?.coinId)
      setValue('reason', dataDetail?.data?.reason)
      setProgramId(dataDetail?.data?.coinId)
      setLinkDocument(dataDetail?.data?.linkDocument)
      setAdjustment(dataDetail?.data?.type)
      setCustomerNames(dataDetail?.data?.name)
      setSearchCustomer(dataDetail?.data?.memberCode)
    }
  }, [
    dataDetail?.data?.memberCode,
    dataDetail?.data?.reason,
    dataDetail?.data?.coinId,
    dataDetail?.data?.coinsAdjustment,
    dataDetail?.data?.name,
    dataDetail?.data?.type,
    dataDetail?.data?.linkDocument,
    setValue,
    listProgram,
    dataDetail?.data
  ])

  const renderOptionsProgram = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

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
              memberCode: val.memberCode,
              name: customerNames,
              coinAdjustmentType: val.coinAdjustmentType,
              coinsAdjustment: val.coinsAdjustment,
              coinId: programId,
              reason: val.reason,
              linkDocument: linkDocument?.data?.data?.link ? linkDocument?.data?.data?.link : linkDocument ?? null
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
                      msg: 'Success Edit Coins Adjustment'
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
    [dispatch, linkDocument, mutation, programId, reset, customerNames, router]
  )

  const RenderForm = useMemo(() => {
    if (!dataDetail?.data || !listProgram) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    } else {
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
            <Typography color='text.primary'>View Coins Adjustment</Typography>
          </Breadcrumbs>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Card sx={{ marginTop: 5 }}>
              <CardHeader title='View Coins Adjustment' />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Status'
                      value={dataDetail?.data?.status}
                      disabled
                      sx={style}
                      fullWidth
                      id='outlined-search'
                      placeholder='Enter Status'
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Member Code'
                      fullWidth
                      id='outlined-search'
                      placeholder='Enter Member Code'
                      required
                      sx={style}
                      onChange={e => {
                        debouncedOnSearch(e.target.value)
                        setValue('memberCode', e.target.value)
                      }}
                      disabled={status !== 'PENDING' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      color='error'
                      defaultValue={dataDetail?.data?.memberCode}
                      InputLabelProps={{ shrink: true }}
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
                      sx={style}
                      id='outlined-search'
                      placeholder='Enter Customer Name'
                      value={customerNames}
                      disabled
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listProgram || []}
                      renderOption={renderOptionsProgram}
                      onChange={(_, value) => {
                        setProgramId(value?.id)
                      }}
                      disabled={status !== 'PENDING' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      defaultValue={listProgram[listProgram?.findIndex((x: any) => x?.id === dataDetail?.data?.coinId)]}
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
                          sx={style}
                          color='error'
                          label='Coins Program'
                          InputLabelProps={{ shrink: true }}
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
                        value={adjustment}
                        onChange={evt => {
                          setAdjustment(evt.target.value)
                        }}
                        row
                      >
                        <FormControlLabel
                          value={'ADDITION'}
                          control={
                            <Radio
                              size='small'
                              sx={style}
                              disabled={
                                status !== 'PENDING' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                              }
                              {...register('coinAdjustmentType', {})}
                            />
                          }
                          label='Addition'
                        />
                        <FormControlLabel
                          value={'DEDUCTION'}
                          control={
                            <Radio
                              size='small'
                              sx={style}
                              disabled={status !== 'PENDING'}
                              {...register('coinAdjustmentType', {})}
                            />
                          }
                          label='Deduction'
                        />
                      </RadioGroup>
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
                      disabled={status !== 'PENDING' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      placeholder='Amount'
                      customInput={TextField}
                      onValueChange={val => setValue('coinsAdjustment', val.floatValue)}
                      thousandSeparator='.'
                      decimalSeparator=','
                      sx={style}
                      fullWidth
                      color='error'
                      defaultValue={dataDetail?.data?.coinsAdjustment}
                      InputLabelProps={{ shrink: true }}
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
                      sx={style}
                      disabled={status !== 'PENDING' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      color='error'
                      defaultValue={dataDetail?.data?.reason}
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'reason.message', '') === '' ? false : true}
                      helperText={get(errors, 'reason.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Upload Document</Typography>
                    <Dropzone
                      setLinkImage={setLinkDocument}
                      linkImage={linkDocument}
                      disabled={status !== 'PENDING' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    />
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
                      {status !== 'PENDING' ? (
                        <Button
                          size='medium'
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
                          variant='contained'
                          disabled={mutation?.isLoading || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        >
                          Done
                        </Button>
                      ) : (
                        <Button size='medium' type='submit' variant='contained' disabled={mutation?.isLoading}>
                          Submit
                        </Button>
                      )}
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
    }
  }, [
    dataDetail?.data,
    listProgram,
    handleSubmit,
    onSubmit,
    status,
    ability,
    router,
    errors,
    customerNames,
    adjustment,
    register,
    linkDocument,
    mutation?.isLoading,
    debouncedOnSearch,
    setValue,
    reset
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditCoinAdjustment
