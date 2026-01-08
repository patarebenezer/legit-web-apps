import { useCallback, useEffect, useMemo, useState } from 'react'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { IListMDVendorContract, IListMDVendor, IListMDItem } from 'src/types'
import { Box, Grid, TextField, Button, Autocomplete, FormHelperText, Skeleton } from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { isVisible } from '../../../../common'
import { useAppSelector } from 'prpo/src/hooks/useStore'
interface IProps {
  data: IListMDVendorContract
  masterData: any
  setFormData: (_val: any) => void
  searchVendor: (_val: string) => void
  searchItem: (_val: string) => void
  btnAction: boolean
  isReset: boolean
  listSiteCode: any
}

export function DetailItemVendor(props: IProps) {
  const { masterData, isReset, setFormData, btnAction, searchVendor, searchItem, listSiteCode } = props
  const [isFetching, setIsFetching] = useState<boolean>(false)
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 5)?.auth_object_detail
  )

  const {
    register,
    handleSubmit,
    setValue,
    // watch,
    reset,
    formState: { errors }
  } = useForm<IListMDVendorContract>({
    defaultValues: {}
  })
  // const watchAllField = watch()
  // console.log('watchAllField', watchAllField)

  const onResetField = useCallback(() => {
    reset({
      site_code: '',
      item_code: '',
      item_desc: '',
      rank: '',
      vendor_code: '',
      vendor_name: '',
      uom: '',
      effective_date: '',
      break_qty_1: '',
      break_qty_2: '',
      break_qty_3: '',
      break_qty_4: '',
      break_qty_5: '',
      break_cost_1: '',
      break_cost_2: '',
      break_cost_3: '',
      break_cost_4: '',
      break_cost_5: ''
    })
    setTimeout(() => {
      setIsFetching(false)
    }, 50)
  }, [reset])

  const onSubmit = useCallback(
    (val: any) => {
      val.vendor_code = val.vendor_code?.split(' - ')[0]
      val.item_code = val.item_code?.split(' - ')[0]
      val.break_qty_1 = val.break_qty_1 !== '' ? val.break_qty_1 : 0
      val.break_qty_2 = val.break_qty_2 !== '' ? val.break_qty_2 : 0
      val.break_qty_3 = val.break_qty_3 !== '' ? val.break_qty_3 : 0
      val.break_qty_4 = val.break_qty_4 !== '' ? val.break_qty_4 : 0
      val.break_qty_5 = val.break_qty_5 !== '' ? val.break_qty_5 : 0
      val.break_cost_1 = val.break_cost_1 !== '' ? val.break_cost_1 : 0
      val.break_cost_2 = val.break_cost_2 !== '' ? val.break_cost_2 : 0
      val.break_cost_3 = val.break_cost_3 !== '' ? val.break_cost_3 : 0
      val.break_cost_4 = val.break_cost_4 !== '' ? val.break_cost_4 : 0
      val.break_cost_5 = val.break_cost_5 !== '' ? val.break_cost_5 : 0
      if (!btnAction && val.vendor_code !== '') setFormData(val)
    },
    [btnAction, setFormData]
  )

  useEffect(() => {
    if (isReset) {
      setIsFetching(true)
      onResetField()
    }
  }, [isReset, onResetField])

  const renderMain = useMemo(() => {
    const listSkeleton = [
      5,
      12 / 9,
      12 / 8,
      12 / 9,
      12 / 8,
      12 / 9,
      5,
      12 / 9,
      12 / 8,
      12 / 9,
      12 / 8,
      12 / 9,
      3,
      2,
      3,
      2,
      2
    ]
    return (
      <>
        {!isFetching ? (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ mb: 5, px: 4 }}>
              <Grid container spacing={2} style={{ padding: '6px' }}>
                <Grid item xs={6} md={5}>
                  <Autocomplete
                    fullWidth
                    disablePortal
                    id='dropdown_vendor'
                    options={(masterData.masterVendor as IListMDVendor[]) || []}
                    onInputChange={(_, values) => {
                      searchVendor(values?.split(' - ')[0])
                    }}
                    onChange={(_, values) => {
                      if (values !== null) {
                        setValue('vendor_code', values?.vendor_code || '')
                        setValue('vendor_name', values?.vendor_name || '')
                      }
                    }}
                    getOptionLabel={(options: IListMDVendor) => `${options.vendor_code} - ${options.vendor_name}`}
                    isOptionEqualToValue={(option, value) => option.vendor_code === value.vendor_code}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('vendor_code', { required: 'This is required' })}
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Vendor'
                        error={get(errors, 'vendor_code.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors.vendor_code && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_code.message}</FormHelperText>
                  )}
                </Grid>

                <Grid item xs={12} md={7}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_qty_1'
                        label='Break Qty 1'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_qty_1', { required: 'This is required' })}
                        error={get(errors, 'break_qty_1.message', '') === '' ? false : true}
                      />
                      {errors.break_qty_1 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_1.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_qty_2'
                        label='Break Qty 2'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_qty_2')}
                        error={get(errors, 'break_qty_2.message', '') === '' ? false : true}
                      />
                      {errors.break_qty_2 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_2.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_qty_3'
                        label='Break Qty 3'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_qty_3')}
                        error={get(errors, 'break_qty_3.message', '') === '' ? false : true}
                      />
                      {errors.break_qty_3 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_3.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_qty_4'
                        label='Break Qty 4'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_qty_4')}
                        error={get(errors, 'break_qty_4.message', '') === '' ? false : true}
                      />
                      {errors.break_qty_4 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_4.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_qty_5'
                        label='Break Qty 5'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_qty_5')}
                        error={get(errors, 'break_qty_5.message', '') === '' ? false : true}
                      />
                      {errors.break_qty_5 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_5.message}</FormHelperText>
                      )}
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={6} md={5}>
                  <Autocomplete
                    fullWidth
                    disablePortal
                    id='dropdown_item'
                    options={(masterData.masterItem as IListMDItem[]) || []}
                    onInputChange={(_, values) => {
                      searchItem(values?.split(' - ')[0])
                    }}
                    onChange={(_, values) => {
                      if (values !== null) {
                        setValue('uom', values?.uom || '')
                        setValue('item_code', values?.item_code || '')
                        setValue('item_desc', values?.item_desc || '')
                      }
                    }}
                    getOptionLabel={(options: IListMDItem) => `${options.item_code} - ${options.item_desc}`}
                    isOptionEqualToValue={(option, value) => option.item_code === value.item_code}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('item_code', { required: 'This is required' })}
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Item'
                        error={get(errors, 'item_code.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors.item_code && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.item_code.message}</FormHelperText>
                  )}
                </Grid>

                <Grid item xs={12} md={7}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_cost_1'
                        label='Break Cost 1'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_cost_1', { required: 'This is required' })}
                        error={get(errors, 'break_cost_1.message', '') === '' ? false : true}
                      />
                      {errors.break_cost_1 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_1.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_cost_2'
                        label='Break Cost 2'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_cost_2')}
                        error={get(errors, 'break_cost_2.message', '') === '' ? false : true}
                      />
                      {errors.break_cost_2 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_2.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_cost_3'
                        label='Break Cost 3'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_cost_3')}
                        error={get(errors, 'break_cost_3.message', '') === '' ? false : true}
                      />
                      {errors.break_cost_3 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_3.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_cost_4'
                        label='Break Cost 4'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_cost_4')}
                        error={get(errors, 'break_cost_4.message', '') === '' ? false : true}
                      />
                      {errors.break_cost_4 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_4.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12 / 5}>
                      <TextField
                        id='break_cost_5'
                        label='Break Cost 5'
                        type='text'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('break_cost_5')}
                        error={get(errors, 'break_cost_5.message', '') === '' ? false : true}
                      />
                      {errors.break_cost_5 && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_5.message}</FormHelperText>
                      )}
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={6} md={5}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={8}>
                      <Autocomplete
                        fullWidth
                        disableClearable
                        id='dropdown_sitecode'
                        options={listSiteCode || []}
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
                    <Grid item xs={6} md={4}>
                      <TextField
                        id='uom'
                        label='UoM'
                        type='text'
                        disabled
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('uom')}
                      />
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={6} md={7}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        id='effective_date'
                        label='Effective Date'
                        type='date'
                        size='small'
                        fullWidth
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        {...register('effective_date', { required: 'This is required' })}
                        error={get(errors, 'effective_date.message', '') === '' ? false : true}
                      />
                      {errors.effective_date && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.effective_date.message}</FormHelperText>
                      )}
                    </Grid>
                    {isVisible(fieldData, 'btn_save_master_vendor_contract') && (
                      <Grid item xs={6} md={3}>
                        {!btnAction ? (
                          <Button
                            id='master_vendor_add_btn_save'
                            fullWidth
                            color='primary'
                            variant='contained'
                            type='submit'
                          >
                            Save
                          </Button>
                        ) : (
                          <LoadingButton
                            loading
                            fullWidth
                            loadingPosition='start'
                            startIcon={<Save />}
                            variant='contained'
                          >
                            Save
                          </LoadingButton>
                        )}
                      </Grid>
                    )}
                    {isVisible(fieldData, 'btn_reset_master_vendor_contract') && (
                      <Grid item xs={6} md={3}>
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
                </Grid>
              </Grid>
            </Box>
          </form>
        ) : (
          <Box sx={{ mb: 5, px: 4 }}>
            <Grid container spacing={2} style={{ padding: '6px' }}>
              {listSkeleton.map((e, idx) => (
                <Grid item xs={e} key={idx}>
                  <Skeleton variant='rounded' height={40} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </>
    )
  }, [
    isFetching,
    handleSubmit,
    onSubmit,
    masterData.masterVendor,
    masterData.masterItem,
    errors,
    register,
    listSiteCode,
    fieldData,
    btnAction,
    searchVendor,
    setValue,
    searchItem,
    onResetField
  ])

  return renderMain
}

export default DetailItemVendor
