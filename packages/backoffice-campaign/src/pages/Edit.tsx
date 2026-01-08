import React, { useEffect, useState, useContext } from 'react'
import slugify from 'slugify'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Autocomplete,
  createFilterOptions,
  InputLabel,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material'

import { useRouter } from 'next/router'
import { isEmpty, get } from 'lodash'
import { useForm, useFieldArray, useController, Controller } from 'react-hook-form'
import moment from 'moment'

import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useGetCampaign,
  useGetListBrand,
  useGetListCustomerGroup,
  useGetListTier,
  useUpdateCampaign,
  useValidatePath
} from 'src/hooks'
import { TCampaign, BACKGROUND_TYPE } from 'src/types'
import { Dropzone, RHFAutoComplete } from 'src/components'
import {
  CAMPAIGN_DOMAIN,
  BUTTON_CAMPAIGN_LIST,
  BUTTON_CAMPAIGN_INITIAL_VALUE,
  isFieldError,
  getFieldErrorMessage
} from 'src/constants'

type IProps = {
  campaignID: string
}

export default function EditCampaign(props: IProps) {
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const filter = createFilterOptions()

  const [brandValue, setBrandValue] = useState<any>([])
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [tierValue, setTierValue] = useState<any>([])
  const [excludeGroupValue, setExcludeGroupValue] = useState<any>([])

  const [backgroundType, setBackgroundTyoe] = useState<BACKGROUND_TYPE>(BACKGROUND_TYPE.color)

  const [headerImage, setHeaderImage] = useState<any>(null)
  const [backgroundImage, setBackgroundImage] = useState<any>(null)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    control,
    setError,
    getValues,
    clearErrors,
    watch
  } = useForm<TCampaign>({ defaultValues: { buttons: [{ ...BUTTON_CAMPAIGN_INITIAL_VALUE }] } })

  const watchStatus = watch('status', 'ACTIVE')

  const campaignMutation = useUpdateCampaign(props.campaignID)
  const campaignDetailQuery = useGetCampaign(props.campaignID)
  const { data: listBrands } = useGetListBrand()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listTier } = useGetListTier()

  const { refetch: refetchPathValidation, isFetching: validationLoading } = useValidatePath(
    getValues('path'),
    getValues('campaignId')
  )

  const onSubmit = async (val: TCampaign, status: string = '') => {
    if (!headerImage || (backgroundType === BACKGROUND_TYPE.image && !backgroundImage)) return

    const res = await refetchPathValidation()

    if (res.isError) {
      setError('path', { message: 'Path already exist' })
      return
    }

    if (moment(val.validTo).isBefore(moment(), 'day')) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Valid To Less Than Today'
        })
      )
      return
    }

    const brandsId = val.brandsId[0] === 'ALL' ? ['ALL'] : val.brandsId.map((e: any) => String(e.brandId || e))
    const tierId = val.tierId[0] === 'ALL' ? ['ALL'] : val.tierId.map((e: any) => String(e.id || e))
    const tierName = val.tierId[0] === 'ALL' ? ['ALL'] : val.tierId.map((e: any) => String(e.tierName || e))
    const customerGroupId =
      val.customerGroupId[0] === 'ALL' ? ['ALL'] : val.customerGroupId.map((e: any) => String(e.id || e))
    const excludeCustomerGroupId =
      val.excludeCustomerGroupId[0] === 'ALL' ? ['ALL'] : val.excludeCustomerGroupId.map((e: any) => String(e.id || e))

    let _headerImage = headerImage
    let _backgroundImage = backgroundImage

    const { campaignId, ...campaign } = campaignDetailQuery?.data?.data || {}

    if (typeof headerImage !== 'string') {
      _headerImage = headerImage?.data?.data?.link as string
    }
    if (typeof backgroundImage !== 'string') {
      _backgroundImage = backgroundImage?.data?.data?.link as string
    }

    const additionalPayload = {
      headerImage: _headerImage,
      backgroundImage: backgroundType === BACKGROUND_TYPE.image ? _backgroundImage : '',
      validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm'),
      validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm'),
      tierId,
      tierName,
      brandsId,
      customerGroupId,
      excludeCustomerGroupId,
      backgroundColor: backgroundType === BACKGROUND_TYPE.color ? val.backgroundColor : '',
      status:
        status === 'active' && val.status === 'ACTIVE'
          ? 'active'
          : status === 'active' && campaignDetailQuery?.data?.data?.status === 'DRAFT'
          ? 'active'
          : status === 'active' && val.status === 'INACTIVE'
          ? 'inactive'
          : status?.toLowerCase()
    }

    try {
      campaignMutation.mutate(
        {
          ...campaign,
          ...val,
          ...additionalPayload
        },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/campaign`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Edit Campaign'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<error', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Submit'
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
          msg: error?.response?.data?.message ?? 'Error Submit'
        })
      )
    }
  }
  const onClose = () => {
    router.push('/campaign')
  }

  const disabledEditting = !ability.can('MANAGE', '/campaign/*')

  const disabledSubmit = campaignMutation.isLoading || !ability.can('MANAGE', '/campaign/*') || validationLoading

  const disabledDraftSubmit =
    campaignMutation.isLoading ||
    !ability.can('MANAGE', '/campaign/*') ||
    validationLoading ||
    campaignDetailQuery?.data?.data?.status !== 'DRAFT'

  const disabledPeriod = !ability.can('MANAGE', '/campaign/*') || campaignDetailQuery?.data?.data?.status === 'ACTIVE'

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'buttons'
  })

  const { field: pathField } = useController({ name: 'path', control, rules: { required: 'This is required' } })

  const onChangeBrand = (values: any) => {
    if (values?.some((e: any) => e === 'Select All')) {
      setBrandValue(['Select All'])
      setValue('brandsId', ['ALL'])
    } else {
      setBrandValue(values?.map((e: any) => e))
      setValue(
        'brandsId',
        values?.map((e: any) => e)
      )
    }
  }

  const onChangeCustomerGroup = (values: any) => {
    if (values?.some((e: any) => e === 'Select All')) {
      setCustomerGroupValue(['Select All'])
      setValue('customerGroupId', ['ALL'])
    } else {
      setCustomerGroupValue(values?.map((e: any) => e))
      setValue(
        'customerGroupId',
        values?.map((e: any) => e.id)
      )
    }
  }

  const onChangeTier = (values: any) => {
    if (values?.some((e: any) => e === 'Select All')) {
      setTierValue(['Select All'])
      setValue('tierId', ['ALL'])
    } else {
      setTierValue(values?.map((e: any) => e))
      setValue(
        'tierId',
        values?.map((e: any) => e)
      )
    }
  }

  const onChangeExcludeCustomerGroup = (values: any) => {
    setExcludeGroupValue(values?.map((e: any) => e))

    setValue(
      'excludeCustomerGroupId',
      values.map((e: any) => e?.id)
    )
  }

  useEffect(() => {
    if (!isEmpty(campaignDetailQuery?.data)) {
      const campaign = campaignDetailQuery?.data?.data
      setValue('campaignId', campaign?.campaignId)
      setValue('name', campaign?.name)
      setValue('path', campaign?.path)
      setValue('validFrom', campaign?.validFrom)
      setValue('validTo', campaign?.validTo)
      setValue('buttons', campaign?.buttons || [])
      setValue('title', campaign?.title)
      setValue('description', campaign?.description)
      setValue('titleDescriptionColor', campaign?.titleDescriptionColor)
      setBackgroundImage(campaign?.backgroundImage || null)
      setHeaderImage(campaign?.headerImage || null)
      setValue('backgroundColor', campaign?.backgroundColor)
      setValue('status', campaign?.status)

      if (campaign?.backgroundImage) {
        setBackgroundTyoe(BACKGROUND_TYPE.image)
      } else {
        setBackgroundTyoe(BACKGROUND_TYPE.color)
      }

      const { brandsId = [], tierId = [], customerGroupId = [], excludeCustomerGroupId = [], tierName = [] } = campaign

      if (brandsId?.some((e: string) => e === 'ALL')) {
        setBrandValue(['Select All'])
        setValue('brandsId', ['ALL'])
      } else {
        if (!isEmpty(listBrands?.data?.data)) {
          const mapBrandIds: any = {}

          brandsId?.forEach((v: any) => (mapBrandIds[v] = true))
          const currentBrandsValue = listBrands?.data?.data?.filter((v: any) => mapBrandIds[v.brandId])

          setBrandValue(currentBrandsValue)
          setValue(
            'brandsId',
            currentBrandsValue?.map((e: any) => e)
          )
        }
      }

      if (tierId?.some((e: any) => e === 'ALL')) {
        setTierValue(['Select All'])
        setValue('tierId', ['ALL'])
      } else {
        if (!isEmpty(listTier?.data?.data)) {
          const mapTierName: any = {}
          tierName?.forEach((v: any) => (mapTierName[v] = true))
          const currentTiers: any = listTier?.data?.data?.filter((v: any) => mapTierName[v.tierName]) || []
          setTierValue(currentTiers)
          setValue(
            'tierId',
            currentTiers?.map((e: any) => e)
          )
        }
      }

      if (customerGroupId?.some((e: any) => e === 'ALL')) {
        setCustomerGroupValue(['Select All'])
        setValue('customerGroupId', ['ALL'])
      } else {
        if (!isEmpty(listCustomerGroup?.data)) {
          const mapCustomerGroupData: any = {}
          customerGroupId.forEach((v: any) => (mapCustomerGroupData[v] = true))

          const currentCustomerGroupValue = listCustomerGroup?.data?.filter((e: any) => mapCustomerGroupData[e.id])

          setCustomerGroupValue(currentCustomerGroupValue)
          setValue(
            'customerGroupId',
            currentCustomerGroupValue?.map((e: any) => e)
          )
        }
      }

      if (!isEmpty(listCustomerGroup?.data)) {
        const mapExclude: any = {}

        excludeCustomerGroupId.forEach((v: any) => (mapExclude[v] = true))

        const currentExcludeGroupValue = listCustomerGroup?.data?.filter((e: any) => mapExclude[e.id])

        setExcludeGroupValue(currentExcludeGroupValue)
        setValue(
          'excludeCustomerGroupId',
          currentExcludeGroupValue.map((e: any) => e)
        )
      }
    }
  }, [campaignDetailQuery?.data, setValue, listBrands?.data?.data, listTier?.data?.data, listCustomerGroup?.data])

  return (
    <>
      <Card>
        <CardHeader title='Edit External Ads' />
        <CardContent>
          <form>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <TextField
                  InputLabelProps={{ shrink: true }}
                  size='small'
                  className='form-control'
                  label='Campaign Name'
                  fullWidth
                  placeholder='Enter Campaign Name'
                  color='error'
                  error={get(errors, 'name.message', '') !== ''}
                  disabled={disabledEditting}
                  {...register('name', {
                    required: 'This is required'
                  })}
                  helperText={get(errors, 'name.message', '')}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Domain'
                  fullWidth
                  placeholder='Domain'
                  color='error'
                  error={false}
                  helperText={''}
                  disabled={true}
                  value={CAMPAIGN_DOMAIN}
                />
              </Grid>
              <Grid item xs={12} md={9}>
                <TextField
                  InputLabelProps={{ shrink: true }}
                  size='small'
                  className='form-control'
                  label='Path'
                  fullWidth
                  placeholder='Path'
                  color='error'
                  helperText={get(errors, 'path.message', '')}
                  disabled={disabledEditting}
                  {...pathField}
                  onChange={event => {
                    clearErrors('path')
                    pathField.onChange(
                      slugify(event.target.value, { lower: true, trim: false, remove: /[*+~.()'"!:@]/g })
                    )
                  }}
                  error={get(errors, 'path.message', '') !== ''}
                />
              </Grid>
              <Grid item xs={12}>
                <InputLabel htmlFor='header-image' sx={{ fontSize: '16px' }}>
                  Header Image
                </InputLabel>
                <Dropzone setLinkImage={setHeaderImage} linkImage={headerImage} disabled={false} />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  InputLabelProps={{ shrink: true }}
                  size='small'
                  className='form-control'
                  label='Title'
                  fullWidth
                  placeholder='Enter Title'
                  color='error'
                  error={get(errors, 'title.message', '') !== ''}
                  disabled={disabledEditting}
                  {...register('title', {
                    required: 'This is required'
                  })}
                  helperText={get(errors, 'title.message', '')}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  InputLabelProps={{ shrink: true }}
                  size='small'
                  className='form-control'
                  label='Description'
                  fullWidth
                  placeholder='Enter Description'
                  color='error'
                  error={get(errors, 'description.message', '') !== ''}
                  disabled={disabledEditting}
                  {...register('description', {
                    required: 'This is required'
                  })}
                  helperText={get(errors, 'description.message', '')}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  type='color'
                  InputLabelProps={{ shrink: true }}
                  size='small'
                  className='form-control'
                  label='Title and Description color'
                  fullWidth
                  placeholder='Title and Description color'
                  color='error'
                  error={get(errors, 'titleDescriptionColor.message', '') !== ''}
                  disabled={disabledEditting}
                  {...register('titleDescriptionColor', {
                    required: 'This is required'
                  })}
                  helperText={get(errors, 'titleDescriptionColor.message', '')}
                />
              </Grid>

              <Grid item xs={12}>
                <FormControl size='small'>
                  <FormLabel id='backgroundColor' sx={{ fontSize: '16px', opacity: 0.68 }}>
                    Background
                  </FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby='backgroundColor'
                    value={backgroundType}
                    name='backgroundColor'
                    onChange={evt => {
                      if (disabledEditting) return
                      setBackgroundTyoe(evt.target.value as BACKGROUND_TYPE)
                    }}
                  >
                    <FormControlLabel value={BACKGROUND_TYPE.color} control={<Radio />} label='Color' />
                    <FormControlLabel value={BACKGROUND_TYPE.image} control={<Radio />} label='Image' />
                  </RadioGroup>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                {backgroundType === BACKGROUND_TYPE.color ? (
                  <TextField
                    type='color'
                    InputLabelProps={{ shrink: true }}
                    size='small'
                    className='form-control'
                    label='Background Color'
                    fullWidth
                    placeholder='Background Color'
                    color='error'
                    error={get(errors, 'backgroundColor.message', '') !== ''}
                    disabled={disabledEditting}
                    {...register('backgroundColor', {
                      required: 'This is required'
                    })}
                    helperText={get(errors, 'backgroundColor.message', '')}
                  />
                ) : (
                  <>
                    <InputLabel htmlFor='header-image' sx={{ fontSize: '16px' }}>
                      Background Image
                    </InputLabel>
                    <Dropzone setLinkImage={setBackgroundImage} linkImage={backgroundImage} disabled={false} />
                  </>
                )}
              </Grid>

              <Grid item xs={12}>
                <Autocomplete
                  filterSelectedOptions
                  disabled={disabledEditting}
                  multiple
                  disablePortal
                  options={listCustomerGroup?.data || []}
                  value={excludeGroupValue}
                  onChange={(e, values) => onChangeExcludeCustomerGroup(values)}
                  getOptionLabel={(options: any) => options.groupName || options}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Exclude Customer Group'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Exclude Customer Group'
                      color='error'
                      error={false}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label='Period Campaign From'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  InputLabelProps={{
                    shrink: true
                  }}
                  inputProps={{ min: moment().format('YYYY-MM-DDThh:mm') }}
                  color='error'
                  disabled={disabledPeriod}
                  {...register('validFrom', {
                    required: 'This is required'
                  })}
                  error={get(errors, 'validFrom.message', '') !== ''}
                  helperText={get(errors, 'validFrom.message', '')}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label='Period Campaign To'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  InputLabelProps={{
                    shrink: true
                  }}
                  inputProps={{ min: moment().format('YYYY-MM-DDThh:mm') }}
                  color='error'
                  disabled={disabledPeriod}
                  {...register('validTo', {
                    required: 'This is required'
                  })}
                  error={get(errors, 'validTo.message', '') !== ''}
                  helperText={get(errors, 'validTo.message', '')}
                />
              </Grid>

              <Grid item xs={12}>
                <RHFAutoComplete
                  name='brandsId'
                  control={control}
                  value={brandValue}
                  options={listBrands?.data?.data || []}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return ['Select All', ...filtered]
                  }}
                  disabled={disabledEditting}
                  label='Brands'
                  placeholder='Enter Brands'
                  onChange={(_, values) => {
                    setError('brandsId', { message: '' })
                    onChangeBrand(values)
                  }}
                  getOptionLabel={(options: any) => options.brandName || options}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <RHFAutoComplete
                  name='customerGroupId'
                  control={control}
                  value={customerGroupValue}
                  options={listCustomerGroup?.data || []}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return ['Select All', ...filtered]
                  }}
                  disabled={disabledEditting}
                  onChange={(_, values) => {
                    setError('customerGroupId', { message: '' })
                    onChangeCustomerGroup(values)
                  }}
                  getOptionLabel={(options: any) => options.groupName || options}
                  label='Customer Group'
                  placeholder='Enter Customer Group'
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <RHFAutoComplete
                  name='tierId'
                  control={control}
                  value={tierValue}
                  options={listTier?.data?.data || []}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return ['Select All', ...filtered]
                  }}
                  disabled={disabledEditting}
                  onChange={(_, values) => {
                    setError('tierId', { message: '' })
                    onChangeTier(values)
                  }}
                  getOptionLabel={(options: any) => options.tierName || options}
                  label='Customer Tier'
                  placeholder='Enter Customer Tier'
                />
              </Grid>
            </Grid>

            {/* MARK: Button Campaign */}

            <Box
              sx={{
                borderRadius: '8px',
                border: '1px solid var(--other-outline-border, #E9E9EC)',
                mt: '24px'
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  p: '16px',
                  borderBottom: '1px solid var(--other-outline-border, #E9E9EC)'
                }}
              >
                <CardHeader title='Button Campaign' sx={{ p: 0 }} />
                <Button
                  size='medium'
                  variant='contained'
                  disabled={disabledEditting}
                  onClick={() => append({ ...BUTTON_CAMPAIGN_INITIAL_VALUE })}
                >
                  Add Button
                </Button>
              </Box>
              <Grid container spacing={5} alignItems='center' pt='16px' px='16px' rowSpacing={2}>
                {fields.map((field, index: number) => (
                  <React.Fragment key={field.id}>
                    <Grid item xs={2.2}>
                      <Autocomplete
                        defaultValue={field.type}
                        filterSelectedOptions
                        disablePortal
                        options={BUTTON_CAMPAIGN_LIST}
                        disabled={disabledEditting}
                        fullWidth
                        renderInput={params => (
                          <TextField
                            {...register(`buttons.${index}.type` as const, { required: 'this is required' })}
                            {...params}
                            className='form-control'
                            placeholder='Choose button type'
                            size='small'
                            color='error'
                            label='Button Type'
                            helperText={getFieldErrorMessage(errors, `buttons.${index}.type.message`)}
                            error={isFieldError(errors, `buttons.${index}.type.message`)}
                          />
                        )}
                      />
                    </Grid>

                    <Grid item xs={2.2}>
                      <TextField
                        disabled={disabledEditting}
                        size='small'
                        className='form-control'
                        label='Button Text'
                        fullWidth
                        placeholder='Enter Button Text'
                        color='error'
                        {...register(`buttons.${index}.text` as const, { required: 'this is required' })}
                        helperText={getFieldErrorMessage(errors, `buttons.${index}.text.message`)}
                        error={isFieldError(errors, `buttons.${index}.link.message`)}
                      />
                    </Grid>

                    <Grid item xs={2.2}>
                      <TextField
                        disabled={disabledEditting}
                        size='small'
                        className='form-control'
                        label='Button Link'
                        fullWidth
                        placeholder='Enter Button Link'
                        color='error'
                        {...register(`buttons.${index}.link` as const, { required: 'this is required' })}
                        helperText={getFieldErrorMessage(errors, `buttons.${index}.link.message`)}
                        error={isFieldError(errors, `buttons.${index}.link.message`)}
                      />
                    </Grid>

                    <Grid item xs={2.2}>
                      <TextField
                        disabled={disabledEditting}
                        type='color'
                        size='small'
                        className='form-control'
                        label='Background Color'
                        fullWidth
                        placeholder='Enter Background Color'
                        color='error'
                        {...register(`buttons.${index}.buttonBackgroundColor` as const, {
                          required: 'this is required'
                        })}
                        helperText={getFieldErrorMessage(errors, `buttons.${index}.buttonBackgroundColor.message`)}
                        error={isFieldError(errors, `buttons.${index}.buttonBackgroundColor.message`)}
                      />
                    </Grid>

                    <Grid item xs={2.2}>
                      <TextField
                        disabled={disabledEditting}
                        type='color'
                        size='small'
                        className='form-control'
                        label='Font Color'
                        fullWidth
                        placeholder='Enter Font Color'
                        color='error'
                        {...register(`buttons.${index}.buttonFontColor` as const, {
                          required: 'this is required'
                        })}
                        helperText={getFieldErrorMessage(errors, `buttons.${index}.buttonFontColor.message`)}
                        error={isFieldError(errors, `buttons.${index}.buttonFontColor.message`)}
                      />
                    </Grid>

                    {index !== 0 && (
                      <Grid item xs={1}>
                        <Box
                          onClick={() => {
                            if (disabledEditting) return
                            remove(index)
                          }}
                          bgcolor='#F46A6A'
                          sx={{
                            color: '#FFF',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            textAlign: 'center',
                            cursor: 'pointer'
                          }}
                        >
                          -
                        </Box>
                      </Grid>
                    )}
                  </React.Fragment>
                ))}
              </Grid>
            </Box>

            {/* MARK: Status */}
            {campaignDetailQuery?.data?.data?.status !== 'DRAFT' && (
              <Grid item xs={12} mt={4}>
                <FormControl size='small'>
                  <FormLabel id='status' sx={{ fontSize: '16px', opacity: 0.68 }}>
                    Status
                  </FormLabel>
                  <Controller
                    rules={{ required: true }}
                    control={control}
                    name='status'
                    render={({ field }) => (
                      <RadioGroup {...field} row value={watchStatus}>
                        <FormControlLabel value='ACTIVE' control={<Radio />} label='Active' />
                        <FormControlLabel value='INACTIVE' control={<Radio />} label='Inactive' />
                      </RadioGroup>
                    )}
                  />
                </FormControl>
              </Grid>
            )}

            {/* MARK: Action buttons */}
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
                  variant='contained'
                  disabled={disabledSubmit}
                  onClick={handleSubmit(val => onSubmit(val, 'active'))}
                >
                  Publish
                </Button>
                <Button size='medium' color='secondary' variant='outlined' onClick={onClose}>
                  Cancel
                </Button>
              </Box>
              <Button
                size='medium'
                color='secondary'
                variant='outlined'
                disabled={disabledDraftSubmit}
                onClick={handleSubmit(val => onSubmit(val, 'draft'))}
              >
                Save As Draft
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </>
  )
}
