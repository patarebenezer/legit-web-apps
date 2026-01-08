import React, { useCallback, useEffect, useMemo, useState, useContext } from 'react'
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
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { IDataDetail } from 'src/types'
import { get, isEmpty } from 'lodash'
import { Dropzone, DropzoneVideo } from '../index'
import moment from 'moment'
import { useRouter } from 'next/router'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

interface IFormInput {
  itemId: any
  widgetId: number | null
  name: any
  url?: string | null
  linkUrl?: string | null
  lineUpName: any
  description?: string | null
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  urlImage?: string | null
  urlVideo?: string | null
  customerGroup?: string | null
  ctaButton?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  widgetDetailId: number | null
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

interface optionTypeProduct {
  productId: string
  productName: string
  productDetail: string
  imageUrl: string
  price?: number | null
  productOutletPrices: string
  productGroup: string
  brandNames: string
  outletNames: string
  templateName: string
  menuCategoriesOutlet: string
  categoriesGeneral: string
  hasVariant: boolean
  preferences: string
  isActive: boolean
  label: null
  totalFavourites: number
  isFavouritedByUser: boolean
}
interface optionTypeCustomerGroup {
  id: string | null
  groupName: string | null
  groupDescription: string | null
  status: string | null
}

interface optionTypeBrandReservation {
  brandId: number | null
  brandGroup: string | null
  brandName: string | null
  brandLogo: string | null
}
interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  data?: IDataDetail
  options: [key: string] | any
  optionsBrand: [key: string] | any
  optionsReservation: optionTypeBrandReservation[] | any
  reservation: any
  optionsContent: any
  optionsCategory: [key: string] | any
  optionsCustomerGroup: optionTypeCustomerGroup[] | any
  widgetCategory: string
  setLinkImage: any
  linkImage: any
  validFromPage: any
  validToPage: any
  setLinkVideo: any
  optionsTicket: [key: string] | any
  linkVideo: any
  setLinkImageThumbnail: any
  fetchingSubmitEdit: any
  linkImageThumbnail: any
  setCustomerGroupValue: any
  customerGroupValue: any
}

interface optionsType {
  brandId: number
  brandIdInternal?: string
  brandGroup: string
  brandName: string
  brandLogo?: string
  outlets?: []
  inactiveDatetime?: string | null
  isActive?: boolean
  createdAt?: string | null
  updatedAt?: string | null
}

interface optionTypeCategory {
  categoryId: number
  categoryGeneral: string
  isActive: boolean
  createdAt: Date
  updatedAt?: any
  isDeleted: boolean
  deletedAt?: any
}

const positionOptions = [
  { label: '0', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 8 },
  { label: '9', value: 9 }
]

export function ModalEditItem(props: IProps) {
  const {
    openModal,
    toggle,
    data,
    options,
    optionsBrand,
    optionsCategory,
    widgetCategory,
    setFormData,
    fetchingSubmitEdit,
    linkImage,
    setLinkImage,
    optionsCustomerGroup,
    validFromPage,
    reservation,
    optionsContent,
    optionsTicket,
    optionsReservation,
    validToPage,
    linkVideo,
    setLinkVideo,
    linkImageThumbnail,
    setLinkImageThumbnail,
    customerGroupValue,
    setCustomerGroupValue
  } = props
  const [validFromChild, setValidFromChild] = useState<any>(null)
  const [fetchingUploadVideo, setFetchingUploadVideo] = useState<boolean>(false)
  const [dataOptionsBrand, setDataOptionsBrand] = useState<any>([])
  const [brandValue, setBrandValue] = useState<any>([])
  const [dataListBrand, setDataListBrand] = useState<any>([])
  const filter = createFilterOptions()
  const router = useRouter()
  const ability = useContext(AbilityContext)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    clearErrors,
    watch,
    formState: { errors }
  } = useForm<IFormInput>({})

  const watchState = watch()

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

  useEffect(() => {
    if (!isEmpty(optionsBrand)) {
      let brands = []
      brands.push({ brandName: 'Select All', brandId: 0 })
      for (let key1 in optionsBrand) {
        brands.push(optionsBrand[key1])
      }
      setDataOptionsBrand(brands)
    }
  }, [optionsBrand])

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.productId}>
        {option.productName} - {option.menuCode} - {option.external_id}
      </li>
    )
  }

  const renderOptionsTicket = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.ticketId}>
        {option.ticketName}
      </li>
    )
  }

  const filterOptionsProduct = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeProduct) => option.productName
  })

  const filterOptionsCategory = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeCategory) => option.categoryGeneral
  })

  const filterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionsType) => option.brandName
  })

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      const dataBrand = []
      for (let key1 in data?.brandsName) {
        dataBrand.push({
          brandId: Number(data?.brandsId[key1]),
          brandName: data?.brandsName[key1]
        })
      }
      setValue('name', data.name)
      setValue('itemId', data.itemId)
      setValue('customerGroup', data.customerGroup)
      setValue('brandsName', data.brandsName)
      setValue('position', data.position)
      setValue('lineUpName', data.lineUpName)
      setValue('description', data.description)
      setValue('readMoreDesc', data.readMoreDesc)
      setValue('readMoreTitle', data.readMoreTitle)
      setValue('validFrom', data.validFrom)
      setValue('validTo', data.validTo)
      setValue('linkUrl', data.linkUrl)
      setValue('ctaButton', data.ctaButton)
      setValue('urlImage', data.urlImage)
      setDataListBrand(dataBrand ?? null)
      setValidFromChild(data?.validFrom)
      setLinkImageThumbnail(data.urlImage === '' ? null : data.urlImage)
      setLinkImage(data.urlImage === '' ? null : data.urlImage)
      setLinkVideo(data.urlVideo === '' ? null : data.urlVideo)
      setCustomerGroupValue(
        data?.customerGroup
          ? data?.customerGroup?.[0] === 'ALL' || data?.customerGroup?.length === 0
            ? ['Select All']
            : optionsCustomerGroup?.filter((_e: { id: string }) =>
                !data?.customerGroup ? [] : data?.customerGroup?.find((_f: string) => _f === _e?.id)
              )
          : []
      )
    }
  }, [
    data,
    openModal,
    reset,
    setValue,
    setLinkImage,
    widgetCategory,
    setLinkImageThumbnail,
    setLinkVideo,
    setCustomerGroupValue,
    optionsCustomerGroup
  ])

  const onChangeBrands = useCallback(
    (values: any) => {
      let dataBrand = []
      let dataBrandId = []
      let dataBrandName = []
      for (let key in values) {
        if (values[key] === 'Select All' || values[key]?.brandName === 'Select All') {
          dataBrand = []
          dataBrandId = []
          dataBrandName = []
          for (let key in optionsBrand) {
            dataBrand.push(optionsBrand[key].brandName)
            dataBrandId.push(optionsBrand[key].brandId)
            dataBrandName.push({
              brandId: optionsBrand[key].brandId,
              brandName: optionsBrand[key].brandName
            })
          }
          break
        } else {
          dataBrand.push(values[key].brandName)
          dataBrandId.push(values[key].brandId)
          dataBrandName.push({
            brandId: values[key].brandId,
            brandName: values[key].brandName
          })
        }
      }
      if (optionsBrand?.length === dataBrandName.length) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else if (values.some((e: any) => e.brandId === 0)) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else {
        setDataListBrand(dataBrandName)
      }
      setValue('brandsId', dataBrandId)
      setValue('brandsName', dataBrand)
    },
    [setValue, optionsBrand]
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
              Detail Information Item
            </Typography>
            <Typography variant='body2'>Detail item widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12} sx={{ marginTop: 10 }}>
                  <Grid container spacing={6}>
                    {widgetCategory === 'VIDEO' ||
                    widgetCategory === 'PROMO EVENT' ||
                    widgetCategory === 'PROMO / EVENT' ? (
                      <Grid item xs={12}>
                        <TextField
                          {...register('name', {
                            required: 'This is required.'
                          })}
                          defaultValue={data?.name}
                          fullWidth
                          className='form-control'
                          placeholder='Enter Name'
                          label='Name'
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          size='small'
                          color='error'
                          error={get(errors, 'name.message', '') === '' ? false : true}
                        />
                      </Grid>
                    ) : widgetCategory === 'LISTING CATEGORY' ? (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={optionsCategory || []}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          defaultValue={
                            optionsCategory &&
                            optionsCategory[optionsCategory.findIndex((x: any) => x === data?.name) ?? 0]
                          }
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('name', {
                                required: 'This is required.'
                              })}
                              className='form-control'
                              placeholder='Choose Category Name'
                              label='Category Name'
                              size='small'
                              color='error'
                              InputLabelProps={{ shrink: true }}
                              error={get(errors, 'name.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                    ) : widgetCategory === 'LISTING BRAND' && reservation === false ? (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={optionsBrand || []}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          defaultValue={
                            optionsBrand &&
                            optionsBrand[optionsBrand.findIndex((x: any) => x.brandName === data?.name) ?? 0]
                          }
                          getOptionLabel={(options: any) => options.brandName}
                          filterOptions={filterOptions}
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('name', {
                                required: 'This is required.'
                              })}
                              className='form-control'
                              placeholder='Choose Brand Name'
                              label='Brand Name'
                              size='small'
                              color='error'
                              InputLabelProps={{ shrink: true }}
                              error={get(errors, 'name.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                    ) : widgetCategory === 'LISTING BRAND' && reservation === true ? (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={optionsReservation || []}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          defaultValue={
                            optionsReservation &&
                            optionsReservation[
                              optionsReservation.findIndex((x: any) => x.brandName === data?.name) ?? 0
                            ]
                          }
                          getOptionLabel={(options: any) => options.brandName}
                          filterOptions={filterOptions}
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('name', {
                                required: 'This is required.'
                              })}
                              className='form-control'
                              placeholder='Choose Brand Name'
                              label='Brand Name'
                              size='small'
                              color='error'
                              InputLabelProps={{ shrink: true }}
                              error={get(errors, 'name.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                    ) : widgetCategory === 'TICKET' ? (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={optionsTicket || []}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          defaultValue={
                            optionsTicket &&
                            optionsTicket[optionsTicket?.findIndex((x: any) => x.ticketId === data?.itemId) ?? 0]
                          }
                          renderOption={renderOptionsTicket}
                          getOptionLabel={(options: any) => options.ticketName}
                          filterOptions={filterOptions}
                          onChange={(e, values) => {
                            setValue('itemId', values?.ticketId), setValue('name', values?.ticketName)
                          }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Choose Item Name'
                              label='Item Name'
                              size='small'
                              color='error'
                              error={get(errors, 'itemId.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                    ) : (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={options || []}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          defaultValue={
                            options && options[options?.findIndex((x: any) => x.productId === data?.itemId) ?? 0]
                          }
                          onChange={(_, values) => {
                            setValue('itemId', values?.productId)
                          }}
                          renderOption={renderOptions}
                          getOptionLabel={(options: any) => options.productName}
                          filterOptions={filterOptionsProduct}
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('name', {
                                required: 'This is required.'
                              })}
                              className='form-control'
                              placeholder='Choose Product Name'
                              label='Product Name'
                              size='small'
                              color='error'
                              InputLabelProps={{ shrink: true }}
                              error={get(errors, 'name.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                    )}
                    {widgetCategory === 'VIDEO' && (
                      <>
                        <Grid item xs={12}>
                          <TextField
                            {...register('readMoreDesc', {
                              required: widgetCategory === 'VIDEO' && 'This is required.'
                            })}
                            defaultValue={data?.readMoreDesc}
                            multiline
                            rows={5}
                            fullWidth
                            className='form-control'
                            placeholder='Enter Description Title'
                            label='Description Read More'
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            size='small'
                            color='error'
                            error={get(errors, 'readMoreDesc.message', '') === '' ? false : true}
                          />
                          {errors.readMoreDesc && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.readMoreDesc?.message}
                            </FormHelperText>
                          )}
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            {...register('readMoreTitle', {})}
                            defaultValue={data?.readMoreTitle}
                            fullWidth
                            className='form-control'
                            placeholder='Enter Title'
                            label='Title'
                            size='small'
                            color='error'
                            error={get(errors, 'readMoreTitle.message', '') === '' ? false : true}
                          />
                          {errors.readMoreTitle && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.readMoreTitle?.message}
                            </FormHelperText>
                          )}
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            {...register('description', {})}
                            fullWidth
                            defaultValue={data?.description}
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
                      </>
                    )}
                    {widgetCategory === 'TICKET' && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Line Up Name'
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          defaultValue={data?.lineUpName}
                          fullWidth
                          placeholder='Enter Line Up Name'
                          {...register('lineUpName', {})}
                          color='error'
                          InputLabelProps={{ shrink: true }}
                          error={get(errors, 'lineUpName.message', '') === '' ? false : true}
                        />
                      </Grid>
                    )}
                    {widgetCategory === 'LISTING CATEGORY' && (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          defaultValue={
                            positionOptions &&
                            positionOptions[positionOptions?.findIndex((x: any) => x.label === data?.position) ?? 0]
                          }
                          options={positionOptions}
                          fullWidth
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('position', {})}
                              className='form-control'
                              placeholder='Choose Position'
                              size='small'
                              color='error'
                              InputLabelProps={{ shrink: true }}
                              label='Position'
                              sx={{ mb: 5 }}
                              error={get(errors, 'position.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                    )}
                    {(widgetCategory === 'MAIN BANNER' ||
                      widgetCategory === 'PROMO EVENT' ||
                      widgetCategory === 'PROMO / EVENT' ||
                      widgetCategory === 'VIDEO') && (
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
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          fullWidth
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
                    )}

                    {(widgetCategory === 'PROMO EVENT' || widgetCategory === 'PROMO / EVENT') && (
                      <>
                        <Grid item xs={12}>
                          <Autocomplete
                            multiple
                            disablePortal
                            limitTags={2}
                            id='combo-box-demo'
                            options={dataOptionsBrand || []}
                            value={dataOptionsBrand?.filter(
                              (_e: { brandId: number }) =>
                                dataListBrand?.find((_f: { brandId: number }) => _f?.brandId === _e?.brandId)
                            )}
                            onChange={(e, values) => onChangeBrands(values)}
                            getOptionLabel={(options: any) => options.brandName || options}
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            fullWidth
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Enter Brands'
                                size='small'
                                InputLabelProps={{ shrink: true }}
                                label='Brands'
                                color='error'
                                error={get(errors, 'brandName.message', '') === '' ? false : true}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}

                    <Grid item xs={12} sm={6}>
                      <TextField
                        defaultValue={moment(data?.validFrom).format('YYYY-MM-DDTHH:mm')}
                        {...register('validFrom', {
                          required: 'This is required'
                        })}
                        onChange={(e: any) => {
                          setValue('validFrom', e.target.value)
                          setValidFromChild(e.target.value)
                        }}
                        inputProps={{
                          min: moment(validFromPage).format('YYYY-MM-DD')
                        }}
                        id='datetime-local'
                        label='Valid From'
                        type='datetime-local'
                        size='small'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        color='error'
                        error={get(errors, 'validFrom.message', '') === '' ? false : true}
                      />
                      {errors.validFrom && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors?.validFrom?.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        defaultValue={moment(data?.validTo).format('YYYY-MM-DDTHH:mm')}
                        id='datetime-local'
                        inputProps={{
                          min: moment(validFromChild).format('YYYY-MM-DD')
                        }}
                        {...register('validTo', {
                          required: 'This is required'
                        })}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        onChange={(e: any) => {
                          setValue('validTo', e.target.value)
                        }}
                        label='Valid To'
                        type='datetime-local'
                        size='small'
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
                    {(widgetCategory === 'IMAGE CAROUSEL' ||
                      widgetCategory === 'MAIN BANNER' ||
                      widgetCategory === 'LISTING BRAND' ||
                      widgetCategory === 'PROMO EVENT' ||
                      widgetCategory === 'PROMO / EVENT' ||
                      widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                      widgetCategory === 'LISTING CATEGORY' ||
                      widgetCategory === 'TICKET') && (
                      <Grid item xs={12}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImage}
                          linkImage={linkImage}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                    )}
                    {widgetCategory === 'VIDEO' && (
                      <>
                        <Grid item xs={12}>
                          <Typography variant='body1'>Upload Thumbnail</Typography>
                          <Dropzone
                            setLinkImage={setLinkImageThumbnail}
                            linkImage={linkImageThumbnail}
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          />
                        </Grid>
                      </>
                    )}
                    {widgetCategory === 'VIDEO' && (
                      <>
                        <Grid item xs={12}>
                          <TextField
                            {...register('ctaButton', {})}
                            onChange={e => {
                              setValue('ctaButton', e?.target?.value)
                              clearErrors('ctaButton')
                            }}
                            fullWidth
                            defaultValue={data?.ctaButton}
                            className='form-control'
                            placeholder='Enter CTA Button'
                            label='CTA Button'
                            size='small'
                            color='error'
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            error={get(errors, 'ctaButton.message', '') === '' ? false : true}
                          />
                        </Grid>
                      </>
                    )}
                    {widgetCategory === 'VIDEO' && (
                      <>
                        <Grid item xs={12}>
                          <TextField
                            {...register('linkUrl', {
                              required: watchState?.ctaButton !== '' && widgetCategory === 'VIDEO' && 'This is required'
                            })}
                            onChange={e => {
                              setValue('linkUrl', e?.target?.value)
                              clearErrors('linkUrl')
                            }}
                            fullWidth
                            defaultValue={data?.linkUrl}
                            className='form-control'
                            placeholder='Enter Link URL / Event Id'
                            label='Link URL / Event Id'
                            size='small'
                            color='error'
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                          />
                          {errors.linkUrl && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                          )}
                        </Grid>
                      </>
                    )}
                    {(widgetCategory === 'PROMO EVENT' || widgetCategory === 'PROMO / EVENT') && (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={optionsContent?.data}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          fullWidth
                          onChange={(event, value) => setValue('contentId', value?.contentId ?? '')}
                          getOptionLabel={(options: any) => options.contentName || options}
                          defaultValue={
                            optionsContent?.data &&
                            optionsContent?.data[
                              optionsContent?.data.findIndex((x: any) => x?.contentId === data?.contentId) ?? 0
                            ]
                          }
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Choose Mapping CMS'
                              size='small'
                              label='Mapping CMS'
                              color='error'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    )}
                    {widgetCategory === 'VIDEO' && (
                      <>
                        <Grid item xs={12}>
                          <Typography variant='body1'>Upload Video</Typography>
                          <DropzoneVideo
                            setLinkVideo={setLinkVideo}
                            setFetchingUploadVideo={setFetchingUploadVideo}
                            linkVideo={linkVideo}
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          />
                        </Grid>
                      </>
                    )}
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button color='primary' type='submit' disabled={fetchingSubmitEdit} variant='contained'>
                    Submit
                  </Button>
                )}
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  onClick={toggle}
                  disabled={fetchingSubmitEdit}
                >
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
    widgetCategory,
    register,
    data?.name,
    data?.readMoreDesc,
    data?.readMoreTitle,
    data?.description,
    data?.lineUpName,
    data?.validFrom,
    data?.validTo,
    data?.ctaButton,
    data?.linkUrl,
    data?.itemId,
    data?.position,
    data?.contentId,
    ability,
    router.pathname,
    style,
    errors,
    optionsCategory,
    reservation,
    optionsBrand,
    filterOptions,
    optionsReservation,
    optionsTicket,
    options,
    filterOptionsProduct,
    optionsCustomerGroup,
    customerGroupValue,
    dataOptionsBrand,
    validFromPage,
    validFromChild,
    setLinkImage,
    linkImage,
    setLinkImageThumbnail,
    linkImageThumbnail,
    watchState?.ctaButton,
    optionsContent?.data,
    setLinkVideo,
    linkVideo,
    fetchingSubmitEdit,
    setValue,
    onChangeCustomerGroup,
    filter,
    dataListBrand,
    onChangeBrands,
    clearErrors
  ])

  return renderMain
}

export default ModalEditItem
