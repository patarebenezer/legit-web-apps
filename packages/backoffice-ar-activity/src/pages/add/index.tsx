import { FC, useMemo, useCallback, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//HOOKS
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useGetListEvent,
  useGetListOutlet,
  useGetListCustomerGroup,
  useGetListTier,
  useAddActivity,
  useGetListCharacters,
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
  Button,
  TextField,
  CardHeader,
  Typography,
  CardContent,
  Breadcrumbs,
  Autocomplete,
  createFilterOptions
} from '@mui/material'
import { NavigateNext, Save } from '@mui/icons-material'
//THIRD PARTY
import { get, upperCase, startCase, camelCase } from 'lodash'
import moment from 'moment'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
//COMPONENTS
import { Dropzone } from 'src/components'
import * as Utils from '@backoffice/utils'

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
    Add New Activity
  </Typography>
]

const toPascalCase = (str: any) => {
  return upperCase(startCase(camelCase(str)).replace(/ /g, ' '))
}

const AddArActivity: FC = () => {
  //QUERY
  const filter = createFilterOptions()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddActivity()
  const { data: listCharters } = useGetListCharacters()
  const { data: listTier } = useGetListTier()
  const { data: listEvent } = useGetListEvent()
  const { data: listMarker } = useGetListMarker()
  const { data: listBrands } = useGetlistBrand()
  const { data: listCustomerGroup } = useGetListCustomerGroup()

  const [paramsBrand, setParamsBrand] = useState<any>([])
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand })
  const {
    register,
    handleSubmit,
    setValue,
    unregister,
    formState: { errors }
  } = useForm<IPropsArActivity>()

  //STATE
  const [linkImage, setLinkImage] = useState<any>(null)
  const [isManualTrigger, setIsManualTrigger] = useState<boolean>(false)
  const [isTransaction, setIsTransaction] = useState<boolean>(false)
  const [isNoTrigger, setIsNoTrigger] = useState<boolean>(false)
  const [isTopUpToken, setIsTopUpToken] = useState<boolean>(false)
  const [isCoinBurn, setIsCoinBurn] = useState<boolean>(false)
  const [isMarker, setIsMarker] = useState<boolean>(false)
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [charactersValue, setCharactersValue] = useState<any>([])
  const [groupValue, setGroupValue] = useState<any>([])
  const [tierValue, setTierValue] = useState<any>([])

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
                outletId: e?.id,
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
      if (!linkImage?.data?.data?.link)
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
          status,
          //ENUM
          eventId: !val.eventId ? null : listEvent?.find((e: any) => e?.name === val.eventId)?.id,
          triggrerActivity: arTriggerOptions.find(e => e?.label === val.triggrerActivity)?.value,
          marker: !isMarker
            ? null
            : listMarker
                .map((e: any) => ({ ...e, label: `${e?.markerId} - ${e?.name}` }))
                .find((e: any) => e?.label === val.marker)?.id ?? '',
          //COMMON FIELD
          icon: linkImage?.data?.data?.link ?? null,
          minValue: isManualTrigger || isNoTrigger || isMarker || isCoinBurn ? null : val.minValue,
          coinBurnValue: isCoinBurn ? val.coinBurnValue : null,
          periodeStart: moment(val.periodeStart).format('YYYY-MM-DD HH:mm'),
          periodeEnd: moment(val.periodeEnd).format('YYYY-MM-DD HH:mm'),
          //MULTIPLE VALUE
          arCharacters: charactersValue?.map((e: any) => e?.characterId ?? []),
          brands: !isTransaction ? [] : val?.brands ?? [],
          outlets: !isTransaction ? [] : val?.outlets ?? []

          //WILL USE AFTER WTF
          // customerGroups: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? [] : val?.customerGroups ?? [],
          // tiersId: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? [] : val.tiersId ?? [],
          // tiersName: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? [] : val.tiersName ?? []
          // details: isManualTrigger || isNoTrigger || isTopUpToken || isMarker ? null : val.details,
        },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/ar-activity`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Activity'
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
      linkImage?.data?.data?.link,
      listEvent,
      listMarker,
      mutation,
      router
    ]
  )

  const RenderMain: any = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pr: 7 }}>
            <CardHeader title='Add New Activity' />
            <Box
              sx={{
                borderRadius: '16px',
                backgroundColor: '#EFEFF0',
                color: '#616376',
                py: '0.25rem',
                px: '25px',
                width: 'min-content',
                textAlign: 'center',
                alignItems: 'center'
              }}
            >
              Inactive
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
                    error={get(errors, 'description.message', '') === '' ? false : true}
                    helperText={get(errors, 'description.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Activity Icon</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                </Grid>
                <Grid item xs={12} md={isManualTrigger || isNoTrigger ? 12 : 6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={arTriggerOptions || []}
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
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      color='error'
                      {...register('minValue', {
                        required: !isManualTrigger && !isNoTrigger && !isMarker && !isCoinBurn && 'This is required.',
                        min: {
                          value: 1,
                          message: 'Minimal Value 1'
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
                      getOptionLabel={(options: any) => options.label}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('marker', { required: 'This is required.' })}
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
                    {...register('periodeStart', {
                      required: 'This is required.'
                    })}
                    InputLabelProps={{
                      shrink: true
                    }}
                    inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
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
                    {...register('periodeEnd', {
                      required: 'This is required.'
                    })}
                    InputLabelProps={{
                      shrink: true
                    }}
                    inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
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
                        disabled={!paramsBrand?.length}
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
                    fullWidth
                    label='Details'
                    placeholder='Enter Details'
                    id='textarea-outlined-static'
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
                    color='error'
                    error={get(errors, 'tnc.message', '') === '' ? false : true}
                    helperText={get(errors, 'tnc.message', undefined)}
                  />
                </Grid>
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
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 3
                    }}
                  >
                    <Button
                      startIcon={<Save />}
                      onClick={handleSubmit(val => onSubmit(val, 'DRAFT'), onSubmitError)}
                      disabled={mutation?.isLoading}
                      size='medium'
                      variant='contained'
                    >
                      Save As Draft
                    </Button>
                    <Button
                      onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'), onSubmitError)}
                      disabled={mutation?.isLoading}
                      size='medium'
                      variant='contained'
                    >
                      Active
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    listEvent,
    register,
    errors,
    linkImage,
    isManualTrigger,
    isNoTrigger,
    isMarker,
    listMarker,
    listCharters,
    charactersValue,
    isTransaction,
    isCoinBurn,
    listBrands?.data,
    brandValue,
    listOutlets?.data,
    outletValue,
    paramsBrand?.length,
    mutation?.isLoading,
    handleSubmit,
    onSubmitError,
    unregister,
    setValue,
    onChangeBrands,
    filter,
    onChangeOutlets,
    router,
    onSubmit
  ])

  return RenderMain
}

export default AddArActivity
