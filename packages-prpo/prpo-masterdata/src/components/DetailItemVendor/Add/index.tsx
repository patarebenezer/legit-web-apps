import { useCallback, useEffect, useMemo, useState } from 'react'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { IListMDVendor } from 'src/types'
import {
  Box,
  Grid,
  TextField,
  Button,
  Autocomplete,
  // InputLabel,
  // Select,
  // FormControl,
  // MenuItem,
  FormHelperText
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { isVisible } from '../../../../common'
import { useAppSelector } from 'prpo/src/hooks/useStore'
interface IProps {
  data: IListMDVendor
  masterData: any
  listSiteCode: any
  setFormData: (_val: any) => void
  btnAction: boolean
  isReset: boolean
}

export function DetailItemVendor(props: IProps) {
  const { masterData, listSiteCode, isReset, setFormData, btnAction } = props
  const [valueTerms, setValueTerms] = useState<string>('')
  const [valueTax, setValueTax] = useState<string>('')
  const [siteCode, setSiteCode] = useState<string>('')
  const listTerms = masterData?.msTerm?.map((object: any) => `${object.term_code} - ${object.term_desc}`)
  const listTaxes = masterData?.msTaxes?.map(
    (object: any) => `${object.tax_code} - ${object.tax_desc} - ${object.tax_rate}%`
  )

  console.log('btnAction', btnAction)

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 4)?.auth_object_detail
  )

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm<IListMDVendor>({
    defaultValues: {}
  })
  const watchAllField = watch()

  const onResetField = useCallback(() => {
    reset({
      site_code: '',
      vendor_code: '',
      vendor_name: '',
      city: '',
      email_address: '',
      email_address_2: '',
      contact: '',
      phone: '',
      address_1: '',
      address_2: '',
      address_3: '',
      address_4: '',
      vendor_email: '',
      category: '',
      fax_num: ''
    })
    setValueTerms('')
    setValueTax('')
    setSiteCode('')
  }, [reset, setValueTerms, setValueTax])

  const onSubmit = useCallback(
    (val: any) => {
      val.terms_code = valueTerms?.split(' - ')[0]
      val.tax_code = valueTax?.split(' - ')[0]
      val.site_code = siteCode
      if (!btnAction && val.vendor_code !== '') setFormData(val)
    },
    [valueTerms, valueTax, siteCode, btnAction, setFormData]
  )

  useEffect(() => {
    if (isReset) {
      onResetField()
    }
  }, [isReset, onResetField])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ mb: 5, px: 4 }}>
            <Grid container spacing={2} style={{ padding: '6px' }}>
              <Grid item xs={12} md={2}>
                <TextField
                  id='vendor_code'
                  label='Vendor Code'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('vendor_code', { required: 'This is required' })}
                  error={get(errors, 'vendor_code.message', '') === '' ? false : true}
                />
                {errors.vendor_code && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_code.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={5}>
                <TextField
                  id='vendor_name'
                  label='Vendor Name'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('vendor_name', { required: 'This is required' })}
                  error={get(errors, 'vendor_name.message', '') === '' ? false : true}
                />
                {errors.vendor_name && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_name.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6} md={5}>
                <Grid container spacing={2} style={{ padding: '0px' }}>
                  <Grid item xs={6} md={12}>
                    <TextField
                      id='pic'
                      label='PIC'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                      {...register('contact', { required: 'This is required' })}
                      error={get(errors, 'contact.message', '') === '' ? false : true}
                    />
                    {errors.contact && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.contact.message}</FormHelperText>
                    )}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={6} md={2}>
                <Autocomplete
                  fullWidth
                  disableClearable
                  id='dropdown_sitecode'
                  value={siteCode}
                  options={listSiteCode || []}
                  onChange={(_, values) => values !== null && setSiteCode(values)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('site_code', { required: 'This is required' })}
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Site Code'
                      error={get(errors, 'site_code.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.site_code && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.site_code.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={5}>
                <TextField
                  id='address_1'
                  label='Address 1'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('address_1', { required: 'This is required' })}
                  error={get(errors, 'address_1.message', '') === '' ? false : true}
                />
                {errors.address_1 && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.address_1.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={5}>
                <TextField
                  id='address_2'
                  label='Address 2'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('address_2')}
                  error={get(errors, 'address_2.message', '') === '' ? false : true}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                <TextField
                  id='city'
                  label='City'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('city')}
                  error={get(errors, 'city.message', '') === '' ? false : true}
                />
              </Grid>
              <Grid item xs={12} md={5}>
                <TextField
                  id='address_3'
                  label='Address 3'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('address_3')}
                  error={get(errors, 'address_3.message', '') === '' ? false : true}
                />
              </Grid>
              <Grid item xs={12} md={5}>
                <TextField
                  id='address_4'
                  label='Address 4'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('address_4')}
                  error={get(errors, 'address_4.message', '') === '' ? false : true}
                />
              </Grid>

              <Grid item xs={6} md={4}>
                <Autocomplete
                  disablePortal
                  id='terms'
                  options={listTerms || []}
                  value={valueTerms}
                  onChange={(e: any) => {
                    setValueTerms(e.target.textContent)
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('terms_code', { required: 'This is required' })}
                      className='form-control'
                      size='small'
                      color='primary'
                      label='Terms'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'terms_code.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.terms_code && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.terms_code.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={8}>
                <TextField
                  id='email_address'
                  label='Email Address'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('email_address', { required: 'This is required' })}
                  error={get(errors, 'email_address.message', '') === '' ? false : true}
                />
                {errors.email_address && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.email_address.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6} md={4}>
                <Autocomplete
                  disablePortal
                  id='tax'
                  options={listTaxes || []}
                  value={valueTax}
                  onChange={(e: any) => {
                    setValueTax(e.target.textContent)
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('tax_code', { required: 'This is required' })}
                      className='form-control'
                      size='small'
                      color='primary'
                      label='Tax'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'tax_code.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.tax_code && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.tax_code.message}</FormHelperText>
                )}
              </Grid>

              {/* <Grid item xs={8}>
                <TextField
                  id='email_address_2'
                  label='Vendor Finance Email'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('email_address_2', { required: 'This is required' })}
                  error={get(errors, 'email_address_2.message', '') === '' ? false : true}
                />
                {errors.email_address_2 && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.email_address_2.message}</FormHelperText>
                )}
              </Grid> */}
              <Grid item xs={6} md={8}>
                <TextField
                  id='vendor_email'
                  label='Auto PRPO Email'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('vendor_email', { required: 'This is required' })}
                  error={get(errors, 'vendor_email.message', '') === '' ? false : true}
                />
                {errors.vendor_email && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_email.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  id='contact'
                  label='Contact'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('phone', { required: 'This is required' })}
                  error={get(errors, 'phone.message', '') === '' ? false : true}
                />
                {errors.phone && <FormHelperText sx={{ color: 'error.main' }}>{errors.phone.message}</FormHelperText>}
              </Grid>
              <Grid item xs={6} md={2}>
                <TextField
                  id='fax_num'
                  label='Fax'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('fax_num')}
                  error={get(errors, 'fax_num.message', '') === '' ? false : true}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                <Autocomplete
                  fullWidth
                  disableClearable
                  id='dropdown_category'
                  value={watchAllField.category ? watchAllField.category : ''}
                  options={['APTRD', 'APNTD']}
                  onChange={(_, values) => values !== null && setValue('category', values)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('category', { required: 'This is required' })}
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Category'
                      error={get(errors, 'category.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.category && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.category.message}</FormHelperText>
                )}
              </Grid>

              {isVisible(fieldData, 'btn_save_master_vendor') && (
                <Grid item xs={6} md={2}>
                  {!btnAction ? (
                    <Button id='master_vendor_add_btn_save' fullWidth color='primary' variant='contained' type='submit'>
                      Save
                    </Button>
                  ) : (
                    <LoadingButton loading fullWidth loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Save
                    </LoadingButton>
                  )}
                </Grid>
              )}
              {isVisible(fieldData, 'btn_reset_master_vendor') && (
                <Grid item xs={6} md={2}>
                  <Button
                    id='master_vendor_add_btn_reset'
                    fullWidth
                    color='error'
                    variant='contained'
                    type='button'
                    onClick={() => onResetField()}
                  >
                    Reset
                  </Button>
                </Grid>
              )}
            </Grid>
          </Box>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    register,
    errors,
    siteCode,
    listSiteCode,
    listTerms,
    valueTerms,
    listTaxes,
    valueTax,
    watchAllField.category,
    fieldData,
    btnAction,
    setValue,
    onResetField
  ])

  return renderMain
}

export default DetailItemVendor
