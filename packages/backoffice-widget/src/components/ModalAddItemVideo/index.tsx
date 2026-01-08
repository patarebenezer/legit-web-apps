import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormHelperText,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { Dropzone, DropzoneVideo } from '../index'
import { get } from 'lodash'
import moment from 'moment'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'

interface IFormInput {
  itemId: any
  widgetId: number | null
  name: string | null
  description?: string | null
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  url?: string | null
  linkUrl?: string | null
  lineUpName: any
  time?: string | null
  ctaButton?: string | null
  customerGroup?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

interface optionTypeCustomerGroup {
  id: string | null
  groupName: string | null
  groupDescription: string | null
  status: string | null
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string] | any
  optionsCustomerGroup: optionTypeCustomerGroup[] | any
  setFormData: (_val: IFormInput) => void
  setLinkVideo: any
  linkVideo: any
  fetchingSubmit: any
  validFromPage: any
  validToPage: any
  setLinkImageThumbnail: any
  linkImageThumbnail: any
  setCustomerGroupValue: any
  customerGroupValue: any
}

export function ModalAddItemVideo(props: IProps) {
  const [fetchingUploadVideo, setFetchingUploadVideo] = useState<boolean>(false)
  const {
    openModal,
    toggle,
    options,
    setFormData,
    fetchingSubmit,
    optionsCustomerGroup,
    linkVideo,
    setLinkVideo,
    validFromPage,
    validToPage,
    linkImageThumbnail,
    setLinkImageThumbnail,
    customerGroupValue,
    setCustomerGroupValue
  } = props
  const [validFromChild, setValidFromChild] = useState<any>(null)
  const filter = createFilterOptions()

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    clearErrors,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      itemId: '',
      widgetId: null,
      name: '',
      description: '',
      readMoreDesc: '',
      readMoreTitle: '',
      url: '',
      linkUrl: '',
      time: '',
      ctaButton: '',
      brandsId: [],
      lineUpName: '',
      brandsName: [],
      position: '',
      validFrom: '',
      validTo: ''
    }
  })

  const watchState = watch()

  useEffect(() => {
    if (openModal) {
      reset({
        itemId: '',
        widgetId: null,
        name: '',
        url: '',
        description: '',
        brandsId: [],
        brandsName: [],
        linkUrl: '',
        ctaButton: '',
        time: '',
        position: '',
        validFrom: '',
        validTo: ''
      })
      setLinkVideo(null)
      setLinkImageThumbnail(null)
      setCustomerGroupValue([])
    }
  }, [openModal, reset, setLinkVideo, setLinkImageThumbnail, setCustomerGroupValue])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setCustomerGroupValue(['Select All'])
        setValue('customerGroup', 'Select All')
      } else {
        setCustomerGroupValue(values?.map((e: any) => e))
        setValue('customerGroup', values?.map((e: any) => e?.id))
      }
    },
    [setCustomerGroupValue, setValue]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Item
            </Typography>
            <Typography variant='body2'>Add item banner widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <Grid container spacing={6}>
                    <Grid item xs={12}>
                      <TextField
                        {...register('name', {
                          required: 'This is required.'
                        })}
                        fullWidth
                        className='form-control'
                        placeholder='Enter Name'
                        label='Name'
                        size='small'
                        color='error'
                        error={get(errors, 'name.message', '') === '' ? false : true}
                      />
                      {errors.name && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors?.name?.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        {...register('readMoreDesc', {
                          required: 'This is required.'
                        })}
                        fullWidth
                        multiline
                        rows={5}
                        className='form-control'
                        placeholder='Enter Description Read More'
                        label='Description Read More'
                        size='small'
                        color='error'
                        error={get(errors, 'readMoreDesc.message', '') === '' ? false : true}
                      />
                      {errors.readMoreDesc && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors?.readMoreDesc?.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        {...register('readMoreTitle', {})}
                        fullWidth
                        className='form-control'
                        placeholder='Enter Title'
                        label='Title'
                        size='small'
                        color='error'
                        error={get(errors, 'readMoreTitle.message', '') === '' ? false : true}
                      />
                      {errors.readMoreTitle && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors?.readMoreTitle?.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        {...register('description', {})}
                        fullWidth
                        multiline
                        rows={5}
                        className='form-control'
                        placeholder='Enter Description Event'
                        label='Description Event'
                        size='small'
                        color='error'
                        error={get(errors, 'description.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validFrom', {
                          required: 'This is required'
                        })}
                        inputProps={{
                          min: moment(validFromPage).format('YYYY-MM-DD')
                        }}
                        onChange={(e: any) => {
                          setValidFromChild(e.target.value)
                        }}
                        id='datetime-local'
                        label='Valid From'
                        type='datetime-local'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validFrom.message', '') === '' ? false : true}
                      />
                      {errors.validFrom && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors?.validFrom?.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validTo', {
                          required: 'This is required'
                        })}
                        id='datetime-local'
                        label='Valid To'
                        disabled={validFromChild === null}
                        inputProps={{
                          min: moment(validFromChild).format('YYYY-MM-DD')
                        }}
                        type='datetime-local'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validTo.message', '') === '' ? false : true}
                      />
                      {errors.validTo && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors?.validTo?.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={optionsCustomerGroup || []}
                        multiple
                        value={customerGroupValue}
                        onChange={(e, values) => onChangeCustomerGroup(values)}
                        filterOptions={(options: any, params: any) => {
                          const filtered = filter(options, params)
                          return [{ groupName: 'Select All' }, ...filtered]
                        }}
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                          return (
                            <li {...props} key={option.id}>
                              {option.groupName}
                            </li>
                          )
                        }}
                        getOptionLabel={(options: any) => options.groupName || options}
                        sx={{ width: '100%' }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('customerGroup', {})}
                            className='form-control'
                            placeholder='Enter Customer Group'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Customer Group'
                            color='error'
                            error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        {...register('ctaButton', {})}
                        onChange={e => {
                          setValue('ctaButton', e?.target?.value)
                          clearErrors('ctaButton')
                        }}
                        fullWidth
                        className='form-control'
                        placeholder='Enter CTA Button'
                        label='CTA Button'
                        size='small'
                        color='error'
                        error={get(errors, 'ctaButton.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        {...register('linkUrl', {
                          required: watchState?.ctaButton !== '' && 'This is required'
                        })}
                        onChange={e => {
                          setValue('linkUrl', e?.target?.value)
                          clearErrors('linkUrl')
                        }}
                        fullWidth
                        className='form-control'
                        placeholder='Enter Link URL / Event Id'
                        label='Link URL / Event Id'
                        size='small'
                        color='error'
                        error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                      />
                      {errors.linkUrl && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Upload Thumbnail</Typography>
                      <Dropzone setLinkImage={setLinkImageThumbnail} linkImage={linkImageThumbnail} />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Upload Video</Typography>
                      <DropzoneVideo
                        setLinkVideo={setLinkVideo}
                        linkVideo={linkVideo}
                        setFetchingUploadVideo={setFetchingUploadVideo}
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button
                  color='primary'
                  disabled={fetchingUploadVideo || fetchingSubmit}
                  type='submit'
                  variant='contained'
                >
                  Submit
                </Button>
                <Button disabled={fetchingSubmit} onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    openModal,
    toggle,
    handleSubmit,
    onSubmit,
    register,
    errors,
    validFromPage,
    validFromChild,
    optionsCustomerGroup,
    customerGroupValue,
    watchState?.ctaButton,
    setLinkImageThumbnail,
    linkImageThumbnail,
    setLinkVideo,
    linkVideo,
    fetchingUploadVideo,
    fetchingSubmit,
    onChangeCustomerGroup,
    filter,
    setValue,
    clearErrors
  ])

  return renderMain
}

export default ModalAddItemVideo
