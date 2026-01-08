import { useCallback, useEffect, useMemo, useState } from 'react'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { IListMDVendor } from 'src/types'
import {
  Box,
  Grid,
  TextField,
  Button,
  // InputLabel,
  // Select,
  // FormControl,
  // MenuItem,
  Autocomplete,
  Dialog,
  DialogContent,
  Typography,
  FormHelperText
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { isVisible, isEnable } from '../../../../common'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  data: IListMDVendor
  masterData: any
  listSiteCode: any
  setFormData: (_val: any) => void
  onDeleteData: (_val: any) => void
  btnAction: boolean
}

export function DetailItemVendor(props: IProps) {
  const { data, masterData, listSiteCode, setFormData, onDeleteData, btnAction } = props
  const [valueTerms, setValueTerms] = useState<string>('')
  const [valueTax, setValueTax] = useState<string>('')
  const [siteCode, setSiteCode] = useState<string>('')
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const listTerms = masterData?.msTerm?.map((object: any) => `${object.term_code} - ${object.term_desc}`)
  const listTaxes = masterData?.msTaxes?.map(
    (object: any) => `${object.tax_code} - ${object.tax_desc} - ${object.tax_rate}%`
  )
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 4)?.auth_object_detail
  )

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const {
    register,
    handleSubmit,
    setValue,
    // watch,
    formState: { errors }
  } = useForm<IListMDVendor>({
    defaultValues: {}
  })
  // const watchAllField = watch()

  const onSubmit = useCallback(
    (val: any) => {
      val.id = data.id
      val.site_code = siteCode
      val.vendor_code = data.vendor_code
      val.category = data.category
      val.terms_code = valueTerms?.split(' - ')[0]
      val.tax_code = valueTax?.split(' - ')[0]

      setFormData(val)
    },
    [data.id, data.vendor_code, data.category, siteCode, valueTerms, valueTax, setFormData]
  )

  useEffect(() => {
    setValue('site_code', data.site_code)
    setValue('vendor_name', data.vendor_name)
    setSiteCode(data.site_code ? data.site_code : '')
    setValue('email_address', data.email_address)
    setValue('email_address_2', data.email_address_2)
    setValue('city', data.city)
    setValue('address_1', data.address_1)
    setValue('address_2', data.address_2)
    setValue('address_3', data.address_3)
    setValue('address_4', data.address_4)
    setValue('contact', data.contact)
    setValue('fax_num', data.fax_num)
    setValue('vendor_email', data.vendor_email)
    setValue('phone', data.phone)

    const objTerms = masterData?.msTerm?.find((o: any) => o.term_code === data.terms_code)
    const objTax = masterData?.msTaxes?.find((o: any) => o.tax_code === data.tax_code)

    setValueTerms(objTerms ? `${objTerms.term_code} - ${objTerms.term_desc}` : '')
    setValueTax(objTax ? `${objTax.tax_code} - ${objTax.tax_desc} - ${objTax.tax_rate}%` : '')
    setValue('terms_code', objTerms ? `${objTerms.term_code} - ${objTerms.term_desc}` : '')
    setValue('tax_code', objTax ? `${objTax.tax_code} - ${objTax.tax_desc} - ${objTax.tax_rate}%` : '')
  }, [
    setValue,
    setValueTerms,
    setValueTax,
    data.email_address,
    data.city,
    data.address_1,
    data.address_2,
    data.address_3,
    data.address_4,
    data.contact,
    data.category,
    data.fax_num,
    data.vendor_email,
    data.phone,
    data.terms_code,
    data.tax_code,
    data.site_code,
    data.email_address_2,
    masterData?.msTerm,
    masterData?.msTaxes,
    data.vendor_name
  ])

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
                  disabled
                  type='text'
                  size='small'
                  value={data.vendor_code ? data.vendor_code : '-'}
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={5}>
                <TextField
                  id='vendor_name'
                  label='Vendor Name'
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  {...register('vendor_name', { required: 'This is required' })}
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
                      disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
              <Grid item xs={6} md={8}>
                <TextField
                  id='vendor_email'
                  label='Auto PRPO Email'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
                  InputLabelProps={{ shrink: true }}
                  {...register('vendor_email', { required: 'This is required' })}
                  error={get(errors, 'vendor_email.message', '') === '' ? false : true}
                />
                {errors.vendor_email && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_email.message}</FormHelperText>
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
              <Grid item xs={12} md={4}>
                <TextField
                  id='contact'
                  label='Contact'
                  type='text'
                  size='small'
                  fullWidth
                  color='primary'
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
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
                  disabled={isEnable(fieldData, 'is_edit_master_vendor')}
                  InputLabelProps={{ shrink: true }}
                  {...register('fax_num')}
                  error={get(errors, 'fax_num.message', '') === '' ? false : true}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                <TextField
                  id='category'
                  label='Category'
                  disabled
                  type='text'
                  size='small'
                  value={data.category ? data.category : '-'}
                  fullWidth
                  color='primary'
                />
              </Grid>
              {isVisible(fieldData, 'btn_update_master_vendor') && (
                <Grid item xs={6} md={2}>
                  {!btnAction ? (
                    <Button
                      id='master_vendor_edit_btn_update'
                      fullWidth
                      color='primary'
                      variant='contained'
                      type='submit'
                    >
                      Update
                    </Button>
                  ) : (
                    <LoadingButton loading fullWidth loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Update
                    </LoadingButton>
                  )}
                </Grid>
              )}
              {isVisible(fieldData, 'btn_delete_master_vendor') && (
                <Grid item xs={6} md={2}>
                  <Button
                    id='master_vendor_edit_btn_delete'
                    fullWidth
                    color='error'
                    variant='contained'
                    type='button'
                    onClick={toggleModalDelete}
                  >
                    Delete
                  </Button>
                </Grid>
              )}
            </Grid>
          </Box>
        </form>
        <Dialog open={openModalDelete} onClose={toggleModalDelete} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant='h6'>Confirmation</Typography>
                <p>Are you sure to delete this?</p>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
                <>
                  <Button type='button' variant='contained' size='medium' onClick={() => onDeleteData({ id: data.id })}>
                    Yes
                  </Button>
                  <Button type='button' color='error' variant='contained' size='medium' onClick={toggleModalDelete}>
                    No
                  </Button>
                </>
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    data.vendor_code,
    data.category,
    data.id,
    fieldData,
    register,
    errors,
    siteCode,
    listSiteCode,
    listTerms,
    valueTerms,
    listTaxes,
    valueTax,
    btnAction,
    toggleModalDelete,
    openModalDelete,
    onDeleteData
  ])

  return renderMain
}

export default DetailItemVendor
