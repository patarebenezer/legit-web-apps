import { useMemo, useCallback, useState, useEffect, useContext } from 'react'
import {
  Box,
  Button,
  Card,
  Grid,
  Switch,
  TextField,
  CardHeader,
  CardContent,
  FormHelperText,
  LinearProgress,
  FormControlLabel
} from '@mui/material'
import moment from 'moment'
import { get, isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IPropsPOSVoucher } from 'src/types'
import { NumericFormat } from 'react-number-format'
import draftToHtml from 'draftjs-to-html'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { EditorState, convertToRaw, ContentState, convertFromHTML } from 'draft-js'
import {
  useGetDetailPOSVoucher,
  useGetDropdownOutlet,
  useGetListEvent,
  useUpdatePOSVoucher,
  useGetOutletHasUsed
} from 'src/hook'
import * as Utils from '@backoffice/utils'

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

type IProps = {
  id: string
  status: string
}

export function EditPOSVoucher(props: IProps) {
  const { id, status } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const filter = createFilterOptions()
  const ability = useContext(AbilityContext)
  const mutation = useUpdatePOSVoucher({ id })
  const { data: dataDetail, refetch: refetchDetail } = useGetDetailPOSVoucher({ id })
  const { data: dataDropdownOutlet } = useGetDropdownOutlet()
  const { data: dataDropdownEvent } = useGetListEvent()
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<IPropsPOSVoucher>()

  const [eventId, setEventId] = useState<string>('')
  const { data: dataOutletHasUsed } = useGetOutletHasUsed({ eventId })

  //STATE
  const watchState = watch()
  const [outletValue, setOutletValue] = useState<any>([])
  const [isMultiple, setIsMultiple] = useState<boolean>(true)
  const [isActive, setIsActive] = useState<boolean>()
  const [isChooseToken, setIsChooseToken] = useState<boolean>(false)
  const [description, setDescription] = useState({
    htmlValue: '<p></p>',
    editorState: EditorState.createEmpty()
  })
  const [isAr, setIsAr] = useState<boolean>(false)
  const [isPresaleReward, setIsPresaleReward] = useState<boolean>(false)

  //SET DEFAULT VALUE TEXT EDITOR
  const getInitialState = useCallback((defaultValue: any) => {
    if (defaultValue) {
      const blocksFromHtml = convertFromHTML(defaultValue)
      const { contentBlocks, entityMap } = blocksFromHtml
      const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap)
      return EditorState.createWithContent(contentState)
    } else {
      return EditorState.createEmpty()
    }
  }, [])

  //USE EFFECT
  useEffect(() => {
    if (!isEmpty(dataDetail?.data) && !isEmpty(dataDropdownOutlet?.data?.data)) {
      setIsChooseToken(Boolean(dataDetail?.data?.isChooseToken))
      setIsMultiple(Boolean(dataDetail?.data?.isMultiple))
      setIsAr(Boolean(dataDetail?.data?.isRewardAr))
      setIsPresaleReward(Boolean(dataDetail?.data?.isPresaleReward))
      setIsActive(dataDetail?.data?.status === 'ACTIVE')
      setValue('eventName', dataDetail?.data?.eventName)
      setValue('minTransaction', dataDetail?.data?.minTransaction)
      setValue('voucherName', dataDetail?.data?.voucherName)
      setValue('voucherId', dataDetail?.data?.voucherId)
      setValue('qty', dataDetail?.data?.qty)
      setValue('startDate', dataDetail?.data?.startDate)
      setValue('endDate', dataDetail?.data?.endDate)
      setValue('status', dataDetail?.data?.status)
      setValue('outlets', dataDetail?.data?.outlets)
      setValue('description', dataDetail?.data?.description)
      setOutletValue(
        !dataDetail?.data?.outlets?.length
          ? [{ outletName: 'Select All', outletId: 0 }]
          : dataDropdownOutlet?.data?.data?.filter(
              (e: any) => dataDetail?.data?.outlets?.find((f: any) => e?.outletId === f?.outletId)
            )
      )
    }
  }, [setValue, dataDetail?.data, dataDropdownOutlet?.data?.data, getInitialState])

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
    (val: IPropsPOSVoucher, statusPOS: string) => {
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
            eventName: isChooseToken ? val.eventName : null,
            isMultiple: isChooseToken ? isMultiple : false,
            isRewardAr: isChooseToken ? isAr : false,
            isPresaleReward: isChooseToken ? isPresaleReward : false,
            minTransaction: 0,
            voucherName: val?.voucherName,
            voucherId: val?.voucherId,
            qty: val?.qty,
            startDate: moment(val?.startDate).format('YYYY-MM-DD HH:mm:ss'),
            endDate: moment(val?.endDate).format('YYYY-MM-DD HH:mm:ss'),
            status: statusPOS
              ? statusPOS
              : status === 'DRAFT' && !isActive
              ? 'ACTIVE'
              : isActive
              ? 'ACTIVE'
              : 'INACTIVE',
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
                    msg: 'Success Edit POS Voucher'
                  })
                )
                refetchDetail()
              }
            },
            onError(err: any) {
              console.log('<<err', err)
            }
          }
        )
      } catch (error: any) {
        console.log('<<error', error)
      }
    },
    [
      dataDropdownEvent,
      dispatch,
      isActive,
      isAr,
      isPresaleReward,
      isChooseToken,
      isMultiple,
      mutation,
      refetchDetail,
      router,
      status
    ]
  )

  const RenderForm = useMemo(() => {
    if (!dataDropdownOutlet?.data?.data || !dataDetail?.data || outletValue === undefined || !dataDropdownEvent) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='View POS Voucher' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <FormControlLabel
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    control={
                      <Switch
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        onChange={(_, val) => {
                          setIsChooseToken(val)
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
                        getOptionLabel={(option: any) => option?.name}
                        defaultValue={
                          dataDropdownEvent[dataDropdownEvent.findIndex((x: any) => x?.name === watchState.eventName)]
                        }
                        onChange={(_, val) => {
                          setEventId(val?.id), setOutletValue([]), setEventId('')
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                          // required: isChooseToken ? 'This is required' : false,
                          min: {
                            value: 0,
                            message: 'Minimum Value Is 1'
                          }
                        })}
                        sx={{ ...style, display: isChooseToken ? 'block' : 'none' }}
                        value={watchState.minTransaction}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    InputLabelProps={{ shrink: true }}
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
                    InputLabelProps={{ shrink: true }}
                    placeholder='Enter Voucher ID'
                    disabled
                    sx={style}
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
                    InputLabelProps={{ shrink: true }}
                    {...register('qty', {
                      required: 'This is required',
                      min: {
                        value: 1,
                        message: 'Minimum Value Is 1'
                      }
                    })}
                    value={dataDetail?.data?.qty}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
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
                    getOptionLabel={(options: any) => options.outletName}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('outlet', {
                          required: outletValue?.length === 0 && 'This is required'
                        })}
                        className='form-control'
                        placeholder='Enter Outlet'
                        size='small'
                        InputLabelProps={{ shrink: true }}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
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
                {dataDetail?.data?.status !== 'DRAFT' && (
                  <Grid item xs={2}>
                    <FormControlLabel
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      control={
                        <Switch
                          className='mt-2 mb-2 me-1 mb-sm-8'
                          onChange={(_, val) => {
                            setIsActive(val)
                          }}
                          checked={isActive}
                        />
                      }
                      label='Active'
                    />
                  </Grid>
                )}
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
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button
                    size='medium'
                    variant='contained'
                    disabled={mutation?.isLoading}
                    onClick={handleSubmit(val => onSubmit(val, ''))}
                  >
                    Submit
                  </Button>
                )}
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
              {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Button
                  size='medium'
                  sx={{
                    display: `${dataDetail?.data?.status === 'DRAFT' ? 'block' : 'none'}`
                  }}
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                >
                  Save As Draft
                </Button>
              )}
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    dataDropdownOutlet?.data?.data,
    dataDetail?.data,
    outletValue,
    dataDropdownEvent,
    ability,
    router,
    isChooseToken,
    isMultiple,
    register,
    watchState.minTransaction,
    watchState.eventName,
    errors,
    isAr,
    isPresaleReward,
    dataOutletHasUsed?.data?.isSelectAll,
    dataOutletHasUsed?.data?.data,
    isActive,
    mutation?.isLoading,
    handleSubmit,
    setValue,
    onChangeOutlets,
    filter,
    onSubmit
  ])
  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditPOSVoucher
