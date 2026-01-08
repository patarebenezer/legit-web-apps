import { useMemo, useCallback, useState } from 'react'
import {
  Box,
  Card,
  Grid,
  Link,
  Switch,
  Button,
  TextField,
  CardHeader,
  Typography,
  CardContent,
  Breadcrumbs,
  FormHelperText,
  FormControlLabel
} from '@mui/material'
import moment from 'moment'
import { get } from 'lodash'
import { useRouter } from 'next/router'
import draftToHtml from 'draftjs-to-html'
import { EditorState, convertToRaw } from 'draft-js'
import { useForm } from 'react-hook-form'
import { IPropsPOSVoucher } from 'src/types'
import { NumericFormat } from 'react-number-format'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { useAddPOSVoucher, useGetDropdownOutlet, useGetListEvent, useGetOutletHasUsed } from 'src/hook'
import * as Utils from '@backoffice/utils'

const DEFAULT_VALUE = {
  voucherName: '',
  voucherId: '',
  qty: '',
  outlet: [],
  outlets: [],
  startDate: '',
  endDate: ''
}

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb'>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      Loyalty Program
    </Link>
    <Link underline='hover' color='inherit' href='/en/pos-voucher'>
      POS Voucher
    </Link>
    <Typography color='text.primary'>Add POS Voucher</Typography>
  </Breadcrumbs>
)

export function AddPOSVoucher() {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddPOSVoucher()
  const filter = createFilterOptions()
  const { data: dataDropdownEvent } = useGetListEvent()
  const { data: dataDropdownOutlet } = useGetDropdownOutlet()
  const {
    register,
    setValue,
    unregister,
    handleSubmit,
    formState: { errors }
  } = useForm<IPropsPOSVoucher>({
    defaultValues: DEFAULT_VALUE
  })

  const [eventId, setEventId] = useState<string>('')
  const { data: dataOutletHasUsed } = useGetOutletHasUsed({ eventId })

  //STATE
  const [outletValue, setOutletValue] = useState<any>([])
  const [isMultiple, setIsMultiple] = useState<boolean>(true)
  const [isChooseToken, setIsChooseToken] = useState<boolean>(false)
  const [description, setDescription] = useState({
    htmlValue: '<p></p>',
    editorState: EditorState.createEmpty()
  })
  const [isAr, setIsAr] = useState<boolean>(false)
  const [isPresaleReward, setIsPresaleReward] = useState<boolean>(false)

  //FUNCTIONS
  const onEditorStateChange = (editorValue: any) => {
    const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))
    setDescription({
      htmlValue: editorStateInHtml,
      editorState: editorValue
    })
  }

  const onChangeOutlets = useCallback(
    (values: any) => {
      if (values.some((e: any) => e.outletId === 0)) {
        setOutletValue([{ outletName: 'Select All', outletId: 0 }])
        setValue('outlets', [])
      } else {
        setOutletValue(
          values?.length === dataDropdownOutlet?.data?.data?.length
            ? [{ outletName: 'Select All', outletId: 0 }]
            : values?.map((e: any) => e)
        )
        setValue('outlets', values?.length === dataDropdownOutlet?.data?.data?.length ? [] : values?.map((e: any) => e))
      }
    },
    [setValue, dataDropdownOutlet?.data?.data]
  )

  const onSubmit = useCallback(
    (val: IPropsPOSVoucher, status: string) => {
      try {
        if (val?.voucherId && val?.voucherId.indexOf(' ') !== -1)
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Voucher ID Is Not Allowed To Have Spaces'
            })
          )
        if (moment(val?.endDate).format('YYYY-MM-DD HH:mm:ss') < moment(val?.startDate).format('YYYY-MM-DD HH:mm:ss')) {
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Start date must be less than end date'
            })
          )
        }
        mutation.mutate(
          {
            isChooseToken,
            eventId: isChooseToken ? dataDropdownEvent?.find((e: any) => e?.name === val?.eventName)?.id : null,
            eventName: isChooseToken ? val?.eventName : null,
            isMultiple: isChooseToken ? isMultiple : false,
            isRewardAr: isChooseToken ? isAr : false,
            isPresaleReward: isChooseToken ? isPresaleReward : false,
            minTransaction: 0,
            voucherName: val?.voucherName,
            voucherId: val?.voucherId,
            qty: val?.qty,
            startDate: moment(val?.startDate).format('YYYY-MM-DD HH:mm:ss'),
            endDate: moment(val?.endDate).format('YYYY-MM-DD HH:mm:ss'),
            status: status,
            outlets: val?.outlets,
            description: val?.description
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/pos-voucher`)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add POS Voucher'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<err, err')
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Add POS Voucher'
                })
              )
            }
          }
        )
      } catch (error: any) {
        console.log('<<error', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Add POS Voucher'
          })
        )
      }
    },
    [dataDropdownEvent, dispatch, isAr, isPresaleReward, isChooseToken, isMultiple, mutation, router]
  )

  const RenderForm = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add POS Voucher' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        onChange={(_, val) => {
                          setIsChooseToken(val)
                          unregister('eventName'), unregister('minTransaction'), setEventId('')
                        }}
                        checked={isChooseToken}
                      />
                    }
                    label='Choose Token'
                  />
                </Grid>
                {isChooseToken && (
                  <>
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={dataDropdownEvent ?? []}
                        onChange={(_, val) => {
                          setEventId(val?.id), setOutletValue([])
                        }}
                        getOptionLabel={(option: any) => option?.name}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('eventName', {
                              required: 'This is required.'
                            })}
                            className='form-control'
                            placeholder='Choose Token Name'
                            size='small'
                            color='error'
                            label='Token Name'
                            error={get(errors, 'eventName.message', '') === '' ? false : true}
                            helperText={get(errors, 'eventName.message', undefined)}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={2} hidden>
                      <FormControlLabel
                        control={
                          <Switch
                            className='mt-2 mb-2 me-1 mb-sm-8'
                            onChange={(_, val) => {
                              setIsMultiple(val)
                            }}
                            checked={isMultiple}
                          />
                        }
                        label='Apply Multiple'
                      />
                    </Grid>
                    <Grid item xs={10} hidden>
                      <NumericFormat
                        size='small'
                        label='Min. Purchase to get'
                        {...register('minTransaction', {
                          // required: 'This is required',
                          min: {
                            value: 0,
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
                        placeholder='Enter Min. Purchase to get'
                        customInput={TextField}
                        onValueChange={val => {
                          setValue('minTransaction', val.floatValue)
                        }}
                        thousandSeparator='.'
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        error={get(errors, 'minTransaction.message', '') === '' ? false : true}
                        helperText={get(errors, 'minTransaction.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            className='mt-2 mb-2 me-1 mb-sm-8'
                            onChange={(_, val) => {
                              setIsAr(val)
                            }}
                            checked={isAr}
                          />
                        }
                        label='Set to Reward AR'
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            className='mt-2 mb-2 me-1 mb-sm-8'
                            onChange={(_, val) => {
                              setIsPresaleReward(val)
                            }}
                            checked={isPresaleReward}
                          />
                        }
                        label='Set to Pre-Sale Token'
                      />
                    </Grid>
                  </>
                )}
                <Grid item xs={12} sm={6}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Voucher  Name'
                    fullWidth
                    placeholder='Enter Voucher  Name'
                    {...register('voucherName', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'voucherName.message', '') === '' ? false : true}
                    helperText={get(errors, 'voucherName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Voucher ID'
                    fullWidth
                    placeholder='Enter Voucher ID'
                    {...register('voucherId', {
                      required: 'This is required',
                      minLength: {
                        value: 3,
                        message: 'Min. 3 Character'
                      },
                      maxLength: {
                        value: 8,
                        message: 'Max. 8 Character'
                      }
                    })}
                    color='error'
                    error={get(errors, 'voucherId.message', '') === '' ? false : true}
                    helperText={get(errors, 'voucherId.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <NumericFormat
                    size='small'
                    label='Quota'
                    {...register('qty', {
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
                    placeholder='Enter Quota'
                    customInput={TextField}
                    onValueChange={val => {
                      setValue('qty', val.floatValue)
                    }}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    error={get(errors, 'qty.message', '') === '' ? false : true}
                  />
                  {errors?.qty && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.qty?.message}</>
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={
                      dataOutletHasUsed?.data?.isSelectAll
                        ? []
                        : dataOutletHasUsed?.data?.data.length
                        ? dataDropdownOutlet?.data?.data.filter(
                            (e: any) => dataOutletHasUsed?.data?.data.every((f: any) => e?.outletId !== f?.outletId)
                          )
                        : dataDropdownOutlet?.data?.data ?? []
                    }
                    onChange={(_, values) => onChangeOutlets(values)}
                    getOptionLabel={(options: any) => options.outletName || options.name || options}
                    renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                      return (
                        <li {...props} key={option.outletId}>
                          {option.outletName}
                        </li>
                      )
                    }}
                    fullWidth
                    value={outletValue}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return !dataOutletHasUsed?.data?.isSelectAll
                        ? [{ outletName: 'Select All', outletId: 0 }, ...filtered]
                        : [...filtered]
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('outlet', {
                          required: outletValue?.length === 0 && 'This is required'
                        })}
                        className='form-control'
                        placeholder='Enter Outlet'
                        size='small'
                        label='Outlet'
                        color='error'
                        error={get(errors, 'outlets.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors.outlets && <FormHelperText sx={{ color: 'error.main' }}>This is required</FormHelperText>}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='date'
                    size='small'
                    label='Start Date'
                    type='datetime-local'
                    fullWidth
                    {...register('startDate', {
                      required: 'This is required.'
                    })}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'startDate.message', '') === '' ? false : true}
                    helperText={get(errors, 'startDate.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='date'
                    size='small'
                    label='End Date'
                    type='datetime-local'
                    fullWidth
                    {...register('endDate', {
                      required: 'This is required.'
                    })}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'endDate.message', '') === '' ? false : true}
                    helperText={get(errors, 'endDate.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    {...register('description', {})}
                    size='small'
                    multiline
                    rows={4}
                    label='Description'
                    placeholder='Description'
                    color='error'
                    error={get(errors, 'description.message', '') === '' ? false : true}
                    helperText={get(errors, 'description.message', undefined)}
                  />
                </Grid>
              </Grid>
            </CardContent>
            <CardContent
              sx={{
                pl: 5,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 3
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 3
                }}
              >
                <Button
                  size='medium'
                  variant='contained'
                  disabled={mutation?.isLoading}
                  onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
                >
                  Submit
                </Button>
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={() => {
                    router.push(`/pos-voucher`)
                  }}
                >
                  Cancel
                </Button>
              </Box>
              <Button
                size='medium'
                color='secondary'
                variant='outlined'
                disabled={mutation?.isLoading}
                onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
              >
                Save As Draft
              </Button>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    isChooseToken,
    dataDropdownEvent,
    isMultiple,
    register,
    errors,
    isAr,
    isPresaleReward,
    dataOutletHasUsed?.data?.isSelectAll,
    dataOutletHasUsed?.data?.data,
    dataDropdownOutlet?.data?.data,
    outletValue,
    mutation?.isLoading,
    handleSubmit,
    unregister,
    setValue,
    onChangeOutlets,
    filter,
    onSubmit,
    router
  ])
  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddPOSVoucher
