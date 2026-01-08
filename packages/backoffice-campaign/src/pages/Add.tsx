import React, { useState, useContext } from 'react'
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
import { get } from 'lodash'
import { useForm, useFieldArray, useController } from 'react-hook-form'
import moment from 'moment'

import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useGetListBrand, useGetListCustomerGroup, useGetListTier, useAddCampaign, useValidatePath } from 'src/hooks'
import { TCampaign, BACKGROUND_TYPE } from 'src/types'
import { Dropzone, RHFAutoComplete } from 'src/components'
import {
  CAMPAIGN_DOMAIN,
  BUTTON_CAMPAIGN_LIST,
  BUTTON_CAMPAIGN_INITIAL_VALUE,
  getFieldErrorMessage,
  isFieldError
} from 'src/constants'

export default function AddCampaign() {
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

  const campaignMutation = useAddCampaign()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    control,
    setError,
    clearErrors,
    getValues
  } = useForm<TCampaign>({
    defaultValues: { buttons: [{ ...BUTTON_CAMPAIGN_INITIAL_VALUE }] }
  })

  const { data: listBrands } = useGetListBrand()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listTier } = useGetListTier()
  const { refetch: refetchPathValidation, isFetching: validationLoading } = useValidatePath(getValues('path'))

  const onSubmit = async (val: TCampaign, status: string = 'active') => {
    if (!headerImage || (backgroundType === BACKGROUND_TYPE.image && !backgroundImage)) return

    const res = await refetchPathValidation()

    if (res.isError) {
      setError('path', { message: 'Path already exist' })
      return
    }

    const brandsId = val.brandsId[0] === 'ALL' ? ['ALL'] : val.brandsId.map((e: any) => String(e.brandId))
    const tierId = val.tierId[0] === 'ALL' ? ['ALL'] : val.tierId.map((e: any) => String(e.id))
    const tierName = val.tierId[0] === 'ALL' ? ['ALL'] : val.tierId.map((e: any) => String(e.tierName))

    let _headerImage = headerImage
    let _backgroundImage = backgroundImage

    let { campaignId: _, ...rest } = val

    if (typeof headerImage !== 'string') {
      _headerImage = headerImage?.data?.data?.link as string
    }
    if (typeof backgroundImage !== 'string') {
      _backgroundImage = backgroundImage?.data?.data?.link as string
    }

    const additionalPayload = {
      headerImage: _headerImage,
      backgroundImage: _backgroundImage,
      validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm'),
      validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm'),
      tierId,
      tierName,
      brandsId
    }

    try {
      campaignMutation.mutate(
        { ...rest, status, ...additionalPayload },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/campaign`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Campaign'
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

  const disabledEditting = campaignMutation.isLoading || !ability.can('MANAGE', '/campaign/*') || validationLoading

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

  return (
    <>
      <Card>
        <CardHeader title='Add External Ads' />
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
                    defaultValue={BACKGROUND_TYPE.color}
                    name='backgroundColor'
                    onChange={evt => setBackgroundTyoe(evt.target.value as BACKGROUND_TYPE)}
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
                  onChange={(e, values) => {
                    onChangeExcludeCustomerGroup(values)
                  }}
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

              {/* MARK: period inputs */}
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
                  disabled={disabledEditting}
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
                  disabled={disabledEditting}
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
                          onClick={() => remove(index)}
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
                  disabled={disabledEditting}
                  onClick={handleSubmit(val => onSubmit(val, 'active'))}
                >
                  Publish
                </Button>
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={disabledEditting}
                  onClick={onClose}
                >
                  Cancel
                </Button>
              </Box>
              <Button
                size='medium'
                color='secondary'
                variant='outlined'
                disabled={disabledEditting}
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
