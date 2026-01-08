/* React Imports */
import React, { FC, useCallback, useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Typography,
  Breadcrumbs,
  Stack,
  CardContent,
  Grid,
  Box,
  Autocomplete,
  TextField,
  InputAdornment,
  FormHelperText,
  CardActions
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import get from 'lodash/get'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'

/* Custom Imports */
import {
  useGetAdditionalInfo,
  useGetListReason,
  useImageUploader,
  usePostSubmitPettyCash,
  useGetWarehouseById
} from 'src/hooks'
import { IListReason, IForm, IListSite } from 'src/types'
import { Webcam } from 'src/components'
import { srcToFile, uploadAll } from 'src/utils'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/petty-cash'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Petty Cash Fund
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add New Petty Cash Fund
  </Typography>
]

type IPropsAdd = {
  dynamicRoute: string
}

const AddPettyCash: FC<IPropsAdd> = props => {
  /** Params */
  const { dynamicRoute } = props

  /** Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /** States */
  const [isNavigateBack, setIsNavigateBack] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')
  const [warehouseByIds, setWarehouseIds] = useState<number[]>([])

  /** Queries */
  const dataAdditionalInfo = useGetAdditionalInfo({ sites: selectedSite?.sitesCode as string })
  const { data: resAdditionalInfo } = dataAdditionalInfo

  const dataReasonList = useGetListReason({ search: searchQuery })
  const { data: resReasonList } = dataReasonList

  const dataWarehouseList = useGetWarehouseById({
    sites: selectedSite?.sitesCode as string,
    search: searchWarehouseById
  })
  const { data: masterWarehouseIds, isSuccess: successMasterWarehouseIds } = dataWarehouseList

  /** Mutations */
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: mutationSubmit, isLoading: isLoadingSubmit } = usePostSubmitPettyCash({
    sites: selectedSite?.sitesCode || ''
  })

  /** Stores */
  const {
    control,
    formState: { errors },
    getValues,
    handleSubmit,
    setValue,
    register,
    watch
  } = useForm<IForm>({
    defaultValues: {
      reason: null,
      description: '',
      documents: [],
      warehouse: null
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'documents',
    rules: { required: true, minLength: 1 }
  })

  /** Sided Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (successMasterWarehouseIds) {
      setWarehouseIds(prev =>
        prev.concat(masterWarehouseIds?.data.map(el => el?.masterWarehouseId).filter(elm => !prev.includes(elm)))
      )
    }
  }, [masterWarehouseIds?.data, successMasterWarehouseIds])

  useEffect(() => {
    if (successMasterWarehouseIds && warehouseByIds.length === 1) {
      setValue('warehouse', masterWarehouseIds.data[0])
    }
  }, [setValue, successMasterWarehouseIds, masterWarehouseIds, warehouseByIds.length])

  /** Functions */
  const onSearchWarehouseById = debounce((text: string) => {
    setSearchWarehouseById(text)
  }, 1000)

  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `PETTY-CASH_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj })
  }

  const handleSearch = debounce((value: string) => {
    setSearchQuery(value)
  }, 1000)

  const onSubmit = useCallback(
    async (data: IForm) => {
      const responses = await uploadAll({ documents: data.documents, uploadFunc: uploadImage })
      if (!responses) return Promise.reject('Error Uploading Files')
      const payload = {
        amount: data?.amount,
        description: data?.description,
        documents: responses,
        externalReasonId: data?.reason?.id as number,
        masterWarehouseId: data.warehouse?.masterWarehouseId
      }

      mutationSubmit(
        {
          ...payload
        },
        {
          onSuccess(data) {
            if (data) {
              router.push('/wms/petty-cash')
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Data Successfully Submited'
                })
              )
            }
          }
        }
      )
    },
    [dispatch, mutationSubmit, router, uploadImage]
  )

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Petty Cash Fund'
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        />
        <CardContent
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        >
          <Grid container spacing={6}>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='110px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PC Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{'-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Brand</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{`${resAdditionalInfo?.brandCode || ''} - ${
                  resAdditionalInfo?.brandName || ''
                } `}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='175px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Management Center</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{`${resAdditionalInfo?.managementCode || ''} - ${
                  resAdditionalInfo?.managementName || ''
                }`}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box width='110px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>

                {warehouseByIds.length === 1 ? (
                  <Typography>{watch('warehouse.masterWarehouseName')}</Typography>
                ) : (
                  <Controller
                    control={control}
                    name='warehouse'
                    defaultValue={null}
                    rules={{ required: true }}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        sx={{ width: '100%' }}
                        autoHighlight
                        options={masterWarehouseIds?.data ?? []}
                        getOptionLabel={option => option.masterWarehouseName || ''}
                        isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                        onChange={(_, value) => {
                          onChange(value)
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            fullWidth
                            label='Choose Warehouse'
                            size='small'
                            error={!!errors?.warehouse}
                            onChange={e => onSearchWarehouseById(e.target.value)}
                            onBlur={() => onSearchWarehouseById('')}
                          />
                        )}
                      />
                    )}
                  />
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Created Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>-</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={2} sx={{ my: 7 }}>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='reason'
                defaultValue={null}
                rules={{ required: true }}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    fullWidth
                    options={resReasonList?.data ?? []}
                    getOptionLabel={(option: IListReason) => option?.reason || ''}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Reason'
                        error={Boolean(get(errors, 'reason', null))}
                        helperText={Boolean(get(errors, 'reason', null)) ? 'Reason Is Required' : ''}
                        onChange={e => handleSearch(e.target.value)}
                        onBlur={() => handleSearch('')}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <NumericFormat
                label='Amount'
                fullWidth
                className='form-control'
                customInput={TextField}
                thousandSeparator='.'
                decimalSeparator=','
                InputProps={{
                  startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                }}
                onValueChange={(val: any) => setValue('amount', val.floatValue)}
                placeholder='Enter Amount'
                {...register('amount', {
                  required: 'This is required'
                })}
                error={get(errors, 'amount.message', '') === '' ? false : true}
              />
              {errors.amount && <FormHelperText sx={{ color: 'error.main' }}>{errors.amount.message}</FormHelperText>}
            </Grid>
            <Grid item xs={12} md={12}>
              <Controller
                name='description'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <>
                    <TextField
                      id='outlined-basic'
                      label='Description'
                      variant='outlined'
                      fullWidth
                      value={value ?? ''}
                      inputProps={{ maxLength: 120 }}
                      onChange={onChange}
                      error={Boolean(get(errors, 'description', null))}
                      helperText={get(errors, 'description', null) ? 'Description is required.' : ''}
                    />
                    <Typography align='right' marginTop={1}>
                      {getValues('description').length} / 120
                    </Typography>
                  </>
                )}
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <Webcam
                imageSrcs={fields.map(field => field.src)}
                onCapture={handlePhotoCapture}
                onDelete={idx => remove(idx)}
                multiple={false}
              />
              {errors.documents ? (
                <Typography fontSize='small' color='error'>
                  Please upload an image
                </Typography>
              ) : null}
            </Grid>
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <LoadingButton
            variant='outlined'
            loading={isNavigateBack}
            sx={{ marginRight: 'auto' }}
            onClick={() => {
              setIsNavigateBack(true)
              router.back()
            }}
          >
            Back
          </LoadingButton>
          <LoadingButton
            size='large'
            loading={isUploadingImage || isLoadingSubmit}
            variant='contained'
            onClick={handleSubmit((data: IForm) => onSubmit(data))}
          >
            Submit
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default AddPettyCash
