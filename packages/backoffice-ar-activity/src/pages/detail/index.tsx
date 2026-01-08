import { useMemo, useCallback, useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//HOOKS
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useGetListEvent,
  useGetListOutlet,
  useGetListCustomerGroup,
  useGetListTier,
  useGetListCharacters,
  useUpdateActivity,
  useGetDetailActivity,
  useGetListMarker,
  useGetlistBrand
} from 'src/hooks'
//TYPES
import { IPropsArActivity } from 'src/types'
//MUI
import {
  Box,
  Card,
  Grid,
  Radio,
  Button,
  TextField,
  CardHeader,
  Typography,
  RadioGroup,
  CardContent,
  Breadcrumbs,
  Autocomplete,
  FormControl,
  LinearProgress,
  FormControlLabel,
  createFilterOptions
} from '@mui/material'
import { NavigateNext, Save } from '@mui/icons-material'
//THIRD PARTY
import { get, startCase, lowerCase, camelCase, upperCase } from 'lodash'
import moment from 'moment'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
//COMPONENTS
import { Dropzone } from 'src/components'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const arTriggerOptions: { label: string; value: string }[] = [
  { label: 'Transaction', value: 'TRANSACTION' },
  // { label: 'Top Up Token', value: 'TOP_UP_TOKEN' },
  { label: 'Manual Trigger', value: 'MANUAL_TRIGGER' },
  { label: 'Marker', value: 'MARKER' },
  { label: 'No Trigger', value: 'NO_TRIGGER' },
  { label: 'Coin Burn', value: 'COIN_BURN' }
]

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      CMS
    </Typography>
  </Link>,
  <Link passHref href='/ar-activity'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      AR Activity
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='500'>
    Edit Activity
  </Typography>
]

const statusColor = [
  { status: 'ACTIVE', color: '#72e128', bgColor: '#eefbe5' },
  { status: 'INACTIVE', color: '#616376', bgColor: '#EFEFF0' },
  { status: 'DRAFT', color: '#fdb528', bgColor: '#f3eada' }
]

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const toPascalCase = (str: any) => {
  return upperCase(startCase(camelCase(str)).replace(/ /g, ' '))
}

const ViewArActivity = (props: { activityId: string }) => {
  const { activityId } = props
  //QUERY
  const filter = createFilterOptions()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const mutation = useUpdateActivity({ activityId })
  const { data: listTier } = useGetListTier()
  const { data: listEvent } = useGetListEvent()
  const { data: listMarker } = useGetListMarker()
  const { data: listBrands } = useGetlistBrand()
  const { data: listCharters } = useGetListCharacters()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: detailActivity, refetch, isSuccess } = useGetDetailActivity({ activityId })

  const [paramsBrand, setParamsBrand] = useState<any>([])
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand })
  const {
    watch,
    register,
    setValue,
    unregister,
    handleSubmit,
    formState: { errors }
  } = useForm<IPropsArActivity>()

  //STATE
  const watchValue = watch()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [isTransaction, setIsTransaction] = useState<boolean>(false)
  const [isManualTrigger, setIsManualTrigger] = useState<boolean>(false)
  const [isNoTrigger, setIsNoTrigger] = useState<boolean>(false)
  const [isTopUpToken, setIsTopUpToken] = useState<boolean>(false)
  const [isCoinBurn, setIsCoinBurn] = useState<boolean>(false)
  const [isMarker, setIsMarker] = useState<boolean>(false)
  const [outletValue, setOutletValue] = useState<any>([])
  const [brandValue, setBrandValue] = useState<any>([])
  const [charactersValue, setCharactersValue] = useState<any>([])
  const [groupValue, setGroupValue] = useState<any>([])
  const [tierValue, setTierValue] = useState<any>([])
  const hasAccess = ability?.can('MANAGE', '/' + router.pathname.split('/')[1])

  //USE EFFECT
  useEffect(() => {
    if (isSuccess) {
      //SET VALUE AR CHARACTERS
      const dataCharacters: any = []
      detailActivity?.data?.arCharacters?.forEach((e: any) => {
        listCharters?.forEach((f: any) => {
          if (e === f?.characterId) {
            dataCharacters?.push(f)
          }
        })
      })
      setCharactersValue(
        dataCharacters?.map((e: any) => ({
          label: `${e?.name} - ${toPascalCase(e?.rewardType)} - ${e?.rewardTypeValue}`,
          characterId: e?.characterId
        }))
      )
      //TRANSACTION
      setIsTransaction(detailActivity?.data?.triggrerActivity === 'TRANSACTION')
      //COIN BURN
      setIsCoinBurn(detailActivity?.data?.triggrerActivity === 'COIN_BURN')
      unregister(detailActivity?.data?.triggrerActivity === 'COIN_BURN' ? 'minValue' : 'icon')
      //MANUAL TRIGGER
      setIsManualTrigger(detailActivity?.data?.triggrerActivity === 'MANUAL_TRIGGER'),
        unregister(detailActivity?.data?.triggrerActivity === 'MANUAL_TRIGGER' ? 'minValue' : 'icon')
      //NO TRIGGER
      setIsNoTrigger(detailActivity?.data?.triggrerActivity === 'NO_TRIGGER'),
        unregister(detailActivity?.data?.triggrerActivity === 'NO_TRIGGER' ? 'minValue' : 'icon')
      //TOP UP TOKEN
      setIsTopUpToken(detailActivity?.data?.triggrerActivity === 'TOP_UP_TOKEN')
      //MARKER
      setIsMarker(detailActivity?.data?.triggrerActivity === 'MARKER'),
        unregister(detailActivity?.data?.triggrerActivity === 'MARKER' ? 'minValue' : 'icon')
      //SET VALUE
      setValue('name', detailActivity?.data?.name),
        setValue('description', detailActivity?.data?.description),
        setValue('eventId', detailActivity?.data?.eventId),
        setLinkImage(detailActivity?.data?.icon)
      setValue('details', detailActivity?.data?.details),
        setValue('tnc', detailActivity?.data?.tnc),
        setValue('triggrerActivity', detailActivity?.data?.triggrerActivity),
        setValue('minValue', detailActivity?.data?.minValue),
        setValue('coinBurnValue', detailActivity?.data?.coinBurnValue),
        setValue('marker', detailActivity?.data?.marker),
        setValue('periodeStart', detailActivity?.data?.periodeStart),
        setValue('periodeEnd', detailActivity?.data?.periodeEnd),
        setValue('customerGroups', detailActivity?.data?.customerGroups),
        setGroupValue(
          detailActivity?.data?.customerGroups?.length
            ? detailActivity?.data?.customerGroups?.[0] === 'ALL'
              ? [{ groupName: 'Select All', id: 0 }]
              : listCustomerGroup?.data?.filter((e: any) =>
                  detailActivity?.data?.customerGroups?.find((id: any) => e?.id === id)
                )
            : []
        ),
        setValue('tiersId', detailActivity?.data?.tiersId),
        setValue('tiersName', detailActivity?.data?.tiersName)
      setTierValue(
        detailActivity?.data?.tiersId?.length
          ? detailActivity?.data?.tiersId?.[0] === 'ALL'
            ? [{ tierName: 'Select All', id: 0 }]
            : listTier?.data?.filter((e: any) => detailActivity?.data?.tiersId?.find((id: any) => e?.id === id))
          : []
      )
      setValue(
        'brands',
        detailActivity?.data?.brands?.map((e: any) => ({ brandId: e?.brandId, brandName: e?.brandName }))
      )
      setBrandValue(
        detailActivity?.data?.triggrerActivity === 'TRANSACTION' ||
          detailActivity?.data?.triggrerActivity === 'COIN_BURN'
          ? detailActivity?.data?.brands?.length
            ? listBrands?.data?.filter((e: any) =>
                detailActivity?.data?.brands?.find((f: any) => e?.brandId === f?.brandId)
              )
            : [{ brandName: 'Select All', id: 0 }]
          : []
      )
      setValue(
        'outlets',
        detailActivity?.data?.outlets?.map((e: any) => ({
          outletCode: e?.outletCode,
          outletId: e?.outletId,
          outletName: e?.outletName
        }))
      )
      setOutletValue(
        detailActivity?.data?.triggrerActivity === 'TRANSACTION' ||
          detailActivity?.data?.triggrerActivity === 'COIN_BURN'
          ? detailActivity?.data?.outlets?.length
            ? detailActivity?.data?.outlets
            : [{ outletName: 'Select All', id: 0 }]
          : []
      )
    }
  }, [isSuccess])

  //FUNCTIONS
  const onSubmitError = useCallback(() => {
    window.scrollTo({
      top: 0
    })
  }, [])

  const onChangeBrands = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setValue('brands', [])
        setBrandValue([{ brandName: 'Select All', id: 0 }])
        setParamsBrand(listBrands?.data.map((e: any) => e?.brandId))
      } else {
        setBrandValue(
          values?.length === listBrands?.data?.length
            ? [{ brandName: 'Select All', id: 0 }]
            : values?.map((e: any) => e) ?? []
        )
        setValue(
          'brands',
          values?.length === listBrands?.data?.length
            ? []
            : values?.map((e: any) => ({
                brandId: e?.brandId,
                brandName: e?.brandName
              })) ?? []
        )
        setParamsBrand(values?.map((e: any) => e?.brandId))
      }
      setOutletValue([])
      setValue('outlets', [])
    },
    [setValue, listBrands?.data]
  )

  const onChangeOutlets = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setOutletValue([{ outletName: 'Select All', id: 0 }])
        setValue('outlets', [])
      } else {
        setOutletValue(
          values?.length === listOutlets?.data?.length
            ? [{ outletName: 'Select All', id: 0 }]
            : values?.map((e: any) => e) ?? []
        )
        setValue(
          'outlets',
          values?.length === listOutlets?.data?.length
            ? []
            : values?.map((e: any) => ({
                outletId: e?.outletId ?? e?.id,
                outletName: e?.outletName,
                outletCode: e?.outletCode
              })) ?? []
        )
      }
    },
    [setValue, listOutlets?.data]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setGroupValue([{ groupName: 'Select All', id: 0 }])
        setValue('customerGroups', ['ALL'])
      } else {
        setGroupValue(
          values?.length === listCustomerGroup?.data?.length
            ? [{ groupName: 'Select All', id: 0 }]
            : values?.map((e: any) => e) ?? []
        )
        setValue(
          'customerGroups',
          values?.length === listCustomerGroup?.data?.length ? ['ALL'] : values?.map((e: any) => e?.id) ?? []
        )
      }
    },
    [listCustomerGroup?.data, setValue]
  )

  const onChangeTiers = useCallback(
    (_: any, values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setTierValue([{ tierName: 'Select All', id: 0 }])
        setValue('tiersId', ['ALL'])
        setValue('tiersName', ['ALL'])
      } else {
        setTierValue(
          values.length === listTier?.data?.length
            ? [{ tierName: 'Select All', id: 0 }]
            : values?.map((e: any) => e) ?? []
        )
        setValue('tiersId', values.length === listTier?.data?.length ? ['ALL'] : values?.map((e: any) => e?.id) ?? [])
        setValue(
          'tiersName',
          values.length === listTier?.data?.length ? ['ALL'] : values?.map((e: any) => e?.tierName) ?? []
        )
      }
    },
    [listTier?.data, setValue]
  )

  const onSubmit = useCallback(
    (val: IPropsArActivity, status: string) => {
      if (!linkImage)
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Icon Required'
          })
        )
      if (moment(val?.periodeStart).format('YYYY-MM-DD HH:mm') > moment(val?.periodeEnd).format('YYYY-MM-DD HH:mm')) {
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Invalid Periode Date'
          })
        )
      }
      mutation.mutate(
        {
          ...val,
          status: status ? status : val.status ? val.status : 'ACTIVE',
          //ENUM
          eventId: !val.eventId
            ? null
            : listEvent?.find((e: any) => e?.name === val.eventId || e?.id === val.eventId)?.id,
          triggrerActivity: arTriggerOptions.find(
            e => e?.label === val.triggrerActivity || e?.value === val.triggrerActivity
          )?.value,
          marker: !isMarker
            ? null
            : listMarker
                .map((e: any) => ({ ...e, label: `${e?.markerId} - ${e?.name}` }))
                .find((e: any) => e?.label === val?.marker || e?.id === val.marker)?.id ?? '',
          //COMMON FIELD
          icon: typeof linkImage === 'string' ? linkImage : linkImage?.data?.data?.link ?? null,
          minValue: isManualTrigger || isNoTrigger || isMarker || isCoinBurn ? null : val.minValue,
          coinBurnValue: isCoinBurn ? val.coinBurnValue : null,
          periodeStart: moment(val.periodeStart).format('YYYY-MM-DD HH:mm'),
          periodeEnd: moment(val.periodeEnd).format('YYYY-MM-DD HH:mm'),
          // details: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? null : val.details,
          //MULTIPLE VALUE
          arCharacters: charactersValue?.map((e: any) => e?.characterId ?? []),
          brands: !isTransaction ? [] : val?.brands ?? [],
          outlets: !isTransaction ? [] : val?.outlets ?? []
          // customerGroups: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? [] : val?.customerGroups ?? [],
          // tiersId: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? [] : val.tiersId ?? [],
          // tiersName: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? [] : val.tiersName ?? []
        },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/ar-activity`)
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Edit Activity'
                })
              )
            }
          }
        }
      )
    },
    [
      charactersValue,
      dispatch,
      isCoinBurn,
      isManualTrigger,
      isMarker,
      isNoTrigger,
      isTransaction,
      linkImage,
      listEvent,
      listMarker,
      mutation,
      refetch,
      router
    ]
  )

  const RenderMain = useMemo(() => {
    if (!detailActivity?.data || !listEvent || !listCharters)
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pr: 7 }}>
            <CardHeader title='Edit Activity' />
            <Box
              sx={{
                borderRadius: '16px',
                backgroundColor: statusColor.find((e: any) => detailActivity?.data?.status === e.status)?.bgColor,
                color: statusColor.find((e: any) => detailActivity?.data?.status === e.status)?.color,
                py: '0.25rem',
                px: '25px',
                width: 'min-content',
                textAlign: 'center',
                alignItems: 'center'
              }}
            >
              {toTitleCase(detailActivity?.data?.status)}
            </Box>
          </Box>
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listEvent || []}
                    disabled={!hasAccess}
                    defaultValue={listEvent?.find((e: any) => e?.id === detailActivity?.data?.eventId)}
                    getOptionLabel={(options: any) => options?.name}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('eventId')}
                        className='form-control'
                        label='Event Name (Optional)'
                        placeholder='Choose Event Name'
                        size='small'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'eventId.message', '') === '' ? false : true}
                        helperText={get(errors, 'eventId.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    label='Activity Name'
                    fullWidth
                    placeholder='Enter Activity Name'
                    {...register('name', { required: 'This is required.' })}
                    color='error'
                    disabled={!hasAccess}
                    error={get(errors, 'name.message', '') === '' ? false : true}
                    helperText={get(errors, 'name.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    label='Activity Description'
                    fullWidth
                    placeholder='Enter Activity Description'
                    {...register('description', { required: 'This is required.' })}
                    color='error'
                    disabled={!hasAccess}
                    error={get(errors, 'description.message', '') === '' ? false : true}
                    helperText={get(errors, 'description.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Activity Icon</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={!hasAccess} />
                </Grid>
                <Grid item xs={12} md={isManualTrigger || isNoTrigger ? 12 : 6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={arTriggerOptions || []}
                    disabled={!hasAccess}
                    getOptionLabel={(options: any) => options.label}
                    onChange={(e, values: any) => {
                      //BOOLEAN
                      setIsTransaction(values?.value === 'TRANSACTION')
                      setIsMarker(values?.value === 'MARKER')
                      setIsTopUpToken(values?.value === 'TOP_UP_TOKEN')
                      setIsCoinBurn(values?.value === 'COIN_BURN')
                      setIsNoTrigger(values?.value === 'NO_TRIGGER')
                      setIsManualTrigger(values?.value === 'MANUAL_TRIGGER')
                      //LOGIC TRIGGER TYPE
                      if (
                        values?.value !== 'TRANSACTION' ||
                        values?.value !== 'TOP_UP_TOKEN' ||
                        values?.value !== 'COIN_BURN'
                      )
                        return unregister('minValue')
                    }}
                    defaultValue={arTriggerOptions?.find(
                      (e: any) => e?.value === detailActivity?.data?.triggrerActivity
                    )}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('triggrerActivity', { required: 'This is required.' })}
                        className='form-control'
                        label='Event AR Triggers'
                        placeholder='Choose Event AR Triggers'
                        size='small'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'triggrerActivity.message', '') === '' ? false : true}
                        helperText={get(errors, 'triggrerActivity.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                {!isManualTrigger && !isNoTrigger && !isMarker && !isCoinBurn ? (
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Min. Value'
                      placeholder='Enter Min. Value'
                      customInput={TextField}
                      disabled={!hasAccess}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      value={watchValue.minValue}
                      color='error'
                      {...register('minValue', {
                        required: !isManualTrigger && !isNoTrigger && !isMarker && !isCoinBurn && 'This is required.',
                        min: {
                          value: 1,
                          message: 'Minimal 1'
                        }
                      })}
                      onValueChange={val => {
                        setValue('minValue', val.floatValue)
                      }}
                      error={get(errors, 'minValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'minValue.message', undefined)}
                    />
                  </Grid>
                ) : null}
                {isCoinBurn && (
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Amount'
                      placeholder='Enter Amount'
                      customInput={TextField}
                      disabled={!hasAccess}
                      value={watchValue.coinBurnValue}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      color='error'
                      {...register('coinBurnValue', {
                        required: isCoinBurn && 'This is required.',
                        min: {
                          value: 1,
                          message: 'Minimal Amount 1'
                        }
                      })}
                      onValueChange={val => {
                        setValue('coinBurnValue', val.floatValue)
                      }}
                      error={get(errors, 'coinBurnValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'coinBurnValue.message', undefined)}
                    />
                  </Grid>
                )}
                {isMarker && (
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listMarker?.map((e: any) => ({ ...e, label: `${e?.markerId} - ${e?.name}` })) || []}
                      disabled={!hasAccess}
                      getOptionLabel={(options: any) => options.label}
                      defaultValue={listMarker
                        ?.map((e: any) => ({ ...e, label: `${e?.markerId} - ${e?.name}` }))
                        ?.find((e: any) => e?.id === detailActivity?.data?.marker)}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('marker', { required: isMarker && 'This is required.' })}
                          className='form-control'
                          label='Marker'
                          placeholder='Choose Marker'
                          size='small'
                          id='outlined-search'
                          color='error'
                          error={get(errors, 'marker.message', '') === '' ? false : true}
                          helperText={get(errors, 'marker.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <Autocomplete
                    multiple
                    disablePortal
                    limitTags={2}
                    id='combo-box-demo'
                    options={
                      listCharters?.map((e: any) => ({
                        ...e,
                        label: `${e?.name} - ${toPascalCase(e?.rewardType)} - ${e?.rewardTypeValue}`
                      })) || []
                    }
                    disabled={!hasAccess}
                    onChange={(_, values) =>
                      setCharactersValue(values?.map((e: any) => ({ label: e?.label, characterId: e?.characterId })))
                    }
                    value={charactersValue}
                    getOptionLabel={(options: any) => options.label}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Characters Name'
                        placeholder='Enter Characters Name'
                        size='small'
                        {...register('arCharacters', {
                          required: !charactersValue?.length && 'This is required.'
                        })}
                        InputLabelProps={{ shrink: true }}
                        color='error'
                        error={get(errors, 'arCharacters.message', '') === '' ? false : true}
                        helperText={`${errors.arCharacters?.message ?? ''}`}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography>Periode</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    id='date'
                    size='small'
                    label='From'
                    type='datetime-local'
                    fullWidth
                    disabled={!hasAccess}
                    inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                    {...register('periodeStart', {
                      required: 'This is required.'
                    })}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'periodeStart.message', '') === '' ? false : true}
                    helperText={get(errors, 'periodeStart.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    id='date'
                    size='small'
                    label='To'
                    type='datetime-local'
                    fullWidth
                    disabled={!hasAccess}
                    inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                    {...register('periodeEnd', {
                      required: 'This is required.'
                    })}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'periodeEnd.message', '') === '' ? false : true}
                    helperText={get(errors, 'periodeEnd.message', undefined)}
                  />
                </Grid>
                {isTransaction && (
                  <>
                    <Grid item xs={6}>
                      <Autocomplete
                        multiple
                        disablePortal
                        limitTags={2}
                        disabled={!hasAccess}
                        id='combo-box-demo'
                        options={listBrands?.data || []}
                        onChange={(e, values) => onChangeBrands(values)}
                        getOptionLabel={(options: any) => options.brandName}
                        fullWidth
                        value={brandValue}
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                          return (
                            <li {...props} key={option.brandId}>
                              {option.brandName}
                            </li>
                          )
                        }}
                        filterOptions={(options: any, params: any) => {
                          const filtered = filter(options, params)
                          return [{ brandName: 'Select All', id: 0 }, ...filtered]
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter Brand'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Brand'
                            color='error'
                            error={get(errors, 'brands.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <Autocomplete
                        multiple
                        disablePortal
                        limitTags={2}
                        id='combo-box-demo'
                        disabled={!hasAccess || !paramsBrand?.length}
                        options={listOutlets?.data || []}
                        onChange={(e, values) => onChangeOutlets(values)}
                        getOptionLabel={(options: any) => options.outletName}
                        fullWidth
                        value={outletValue}
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                          return (
                            <li {...props} key={option.id}>
                              {option.outletName}
                            </li>
                          )
                        }}
                        filterOptions={(options: any, params: any) => {
                          const filtered = filter(options, params)
                          return listOutlets?.data?.length
                            ? [{ outletName: 'Select All', id: 0 }, ...filtered]
                            : [...filtered]
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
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
                    </Grid>
                    {/* <Grid item xs={12} md={6}>
                          <Autocomplete
                            multiple
                            disablePortal
                            limitTags={2}
                            id='combo-box-demo'
                            disabled={!hasAccess}
                            options={listCustomerGroup?.data || []}
                            value={groupValue}
                            onChange={(e, values) => onChangeCustomerGroup(values)}
                            getOptionLabel={(options: any) => options.groupName}
                            fullWidth
                            filterOptions={(options: any, params: any) => {
                              const filtered = filter(options, params)
                              return [{ groupName: 'Select All', id: 0 }, ...filtered]
                            }}
                            renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                              return (
                                <li {...props} key={option.id}>
                                  {option.groupName}
                                </li>
                              )
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Enter Customer Group'
                                size='small'
                                InputLabelProps={{ shrink: true }}
                                label='Customer Group'
                                color='error'
                                error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                              />
                            )}
                          />
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Autocomplete
                            multiple
                            disablePortal
                            limitTags={2}
                            options={listTier?.data || []}
                            onChange={onChangeTiers}
                            disabled={!hasAccess}
                            getOptionLabel={(option: any) => option.tierName}
                            fullWidth
                            value={tierValue}
                            filterOptions={(options: any, params: any) => {
                              const filtered = filter(options, params)
                              return [{ tierName: 'Select All', id: 0 }, ...filtered]
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Enter Customer Tier'
                                size='small'
                                InputLabelProps={{ shrink: true }}
                                label='Customer Tier'
                                color='error'
                                error={get(errors, 'tiers.message', '') !== ''}
                              />
                            )}
                          />
                        </Grid>*/}
                  </>
                )}
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    label='Details'
                    fullWidth
                    placeholder='Enter Details'
                    disabled={!hasAccess}
                    {...register('details')}
                    color='error'
                    error={get(errors, 'details.message', '') === '' ? false : true}
                    helperText={get(errors, 'details.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    label='Terms and Conditions'
                    placeholder='Enter Terms and Conditions'
                    id='textarea-outlined-static'
                    {...register('tnc')}
                    disabled={!hasAccess}
                    color='error'
                    error={get(errors, 'tnc.message', '') === '' ? false : true}
                    helperText={get(errors, 'tnc.message', undefined)}
                  />
                </Grid>
                {detailActivity?.data?.status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                      <RadioGroup
                        sx={{ paddingLeft: 3 }}
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={detailActivity?.data?.status}
                      >
                        <FormControlLabel
                          value={'ACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='Active'
                        />
                        <FormControlLabel
                          value={'INACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='Inactive'
                        />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                )}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    mt: '50px',
                    pl: 5
                  }}
                >
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      router.push(`/ar-activity`)
                    }}
                  >
                    Cancel
                  </Button>
                  {hasAccess && (
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 3
                      }}
                    >
                      {detailActivity?.data?.status === 'DRAFT' && (
                        <Button
                          startIcon={<Save />}
                          onClick={handleSubmit(val => onSubmit(val, 'DRAFT'), onSubmitError)}
                          disabled={mutation?.isLoading}
                          size='medium'
                          variant='contained'
                        >
                          Save As Draft
                        </Button>
                      )}
                      <Button
                        onClick={handleSubmit(val => onSubmit(val, ''))}
                        disabled={mutation?.isLoading}
                        size='medium'
                        variant='contained'
                      >
                        {detailActivity?.data?.status === 'DRAFT' ? 'Active' : 'Save Changes'}
                      </Button>
                    </Box>
                  )}
                </Box>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    detailActivity?.data,
    listEvent,
    listCharters,
    hasAccess,
    register,
    errors,
    linkImage,
    isManualTrigger,
    isNoTrigger,
    isMarker,
    isCoinBurn,
    watchValue.minValue,
    watchValue.coinBurnValue,
    listMarker,
    charactersValue,
    isTransaction,
    listBrands?.data,
    brandValue,
    paramsBrand?.length,
    listOutlets?.data,
    outletValue,
    ability,
    router,
    mutation?.isLoading,
    handleSubmit,
    onSubmitError,
    unregister,
    setValue,
    onChangeBrands,
    filter,
    onChangeOutlets,
    onSubmit
  ])

  return RenderMain
}

export default ViewArActivity
