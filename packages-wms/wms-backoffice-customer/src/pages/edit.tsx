/* React Imports */
import React, { useState, useEffect, useMemo } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Stack,
  TextField,
  Button,
  IconButton,
  Breadcrumbs,
  Typography,
  CircularProgress,
  Autocomplete
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Add, Delete } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { get, debounce } from 'lodash'
import { useFieldArray, useForm, Controller } from 'react-hook-form'
import { removeEmptyFields } from 'src/helpers/removeEmptyFields'
import {
  useGetCustomerPriceGroup,
  useGetDetailCustomer,
  useUpdateCustomer,
  useGetTaxList,
  useGetListPaymentTerm,
  useGetListCoa
} from 'src/hooks'

/* Type Imports */
import type { IListPriceGroup, IPropsContactCustomer, IListTax, TListCoa } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/customer'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/customer'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Customer
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Edit Customer
  </Typography>
]

type IProps = {
  customerId: string
}

interface IFormInput {
  code: string | null
  name: string | null
  address: string | null
  masterPriceGroupId: string
  priceGroup?: null | IListPriceGroup
  tax: IListTax | null
  payment: IListTax | null
  contacts: IPropsContactCustomer[]
  coa: TListCoa | null
}

const EditCustomer: React.FC<IProps> = props => {
  const { customerId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [searchTax, setSearchTax] = useState<string>('')
  const [searchPaymentTerm, setSearchPaymentTerm] = useState<string>('')
  const [searchCoa, setSearchCoa] = useState<string>('')

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    control,
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      code: '',
      name: '',
      address: '',
      priceGroup: null,
      payment: null,
      tax: null,
      coa: null,
      contacts: [
        {
          name: '',
          phoneNo: '',
          email: ''
        }
      ]
    }
  })

  const { fields, append, remove } = useFieldArray({ name: 'contacts', control })

  /* Queries */
  const { data } = useGetCustomerPriceGroup()
  const dataDetailCustomer = useGetDetailCustomer({ customerId })
  const {
    data: detailCustomer,
    isSuccess: isGetDetailCustomerSuccess,
    isLoading: isLoadingCustomerSuccess
  } = dataDetailCustomer
  const { data: dataTax } = useGetTaxList({ name: searchTax })
  const { data: dataPayment } = useGetListPaymentTerm({ name: searchPaymentTerm })
  const { data: resDataCoa } = useGetListCoa({ search: searchCoa })

  /* Mutations */
  const { mutate: mutation, isLoading: loadingUpdate } = useUpdateCustomer({ customerId })

  /* Functions */
  const handleTaxSearch = debounce((value: string) => setSearchTax(value), 1000)
  const handlePaymentSearch = debounce((value: string) => setSearchPaymentTerm(value), 1000)
  const onSeachCoa = debounce((text: string) => {
    setSearchCoa(text)
  }, 1000)

  const onSubmit = (data: IFormInput) => {
    const payload = {
      code: data.code,
      name: data.name,
      address: data.address,
      externalTaxId: data?.tax?.id_odoo.toString() ?? '',
      externalTaxCode: data?.tax?.name ?? '',
      externalTaxDesc: data?.tax?.name ?? '',
      externalPaymentTermId: data?.payment?.id_odoo.toString() ?? '',
      externalPaymentTermCode: data?.payment?.name ?? '',
      externalPaymentTermDesc: data?.payment?.name ?? '',
      masterPriceGroupId: data.priceGroup?.masterPriceGroupId ?? '',
      accountId: data.coa?.id as number,
      contacts: removeEmptyFields(data.contacts)
    }
    mutation(
      {
        ...payload
      },
      {
        onSuccess(data) {
          if (data) {
            router.push(`/wms/customer`)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Customer Successfully Edited'
              })
            )
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  /* Variables */
  const priceGroupResponse = useMemo(
    () => data?.data?.data.filter((item: IListPriceGroup) => item.active) ?? [],
    [data?.data?.data]
  )

  /* Effects */
  useEffect(() => {
    if (isGetDetailCustomerSuccess) {
      const res = detailCustomer?.data?.data
      setValue('code', res?.code)
      setValue('name', res?.name)
      setValue('address', res?.address)
      setValue('contacts', res?.contacts)
      setValue(
        'priceGroup',
        priceGroupResponse.find((item: IListPriceGroup) => item.number === res?.masterPriceGroupNumber)
      )
      setValue('payment', dataPayment?.data?.find(el => el.name === res?.externalPaymentTermCode) as IListTax)
      setValue('tax', dataTax?.data?.find(el => el.name === res?.externalTaxCode) as IListTax)
      setValue(
        'coa',
        res.accountId
          ? { companyCode: res.accountCode, code: res.accountCode, name: res.accountName, id: res.accountId }
          : null
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setValue, isGetDetailCustomerSuccess, detailCustomer, priceGroupResponse, resDataCoa?.data])

  /* Render Functions */
  const renderContent = () => {
    if (isLoadingCustomerSuccess) {
      return (
        <Grid container direction='column' justifyContent='center' alignItems='center'>
          <CircularProgress />
        </Grid>
      )
    }
    return (
      <Box component='form' onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={5} sx={{ mb: 5 }}>
          <Grid item xs={12} md={6}>
            <TextField
              size='small'
              className='form-control'
              label='Customer Code'
              fullWidth
              id='outlined-search'
              placeholder='Enter Customer Code'
              {...register('code', {
                required: 'This is required'
              })}
              error={Boolean(get(errors, 'code.message', ''))}
              helperText={get(errors, 'code.message', undefined)}
              disabled
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              size='small'
              className='form-control'
              label='Customer Name'
              fullWidth
              id='outlined-search'
              placeholder='Enter Customer Name'
              {...register('name', {
                required: 'This is required'
              })}
              error={Boolean(get(errors, 'name.message', ''))}
              helperText={get(errors, 'name.message', undefined)}
              disabled
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              size='small'
              className='form-control'
              label='Address'
              fullWidth
              id='outlined-search'
              placeholder='Enter Customer Address'
              {...register('address', {
                required: 'This is required'
              })}
              error={Boolean(get(errors, 'address.message', ''))}
              helperText={get(errors, 'address.message', undefined)}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name='priceGroup'
              rules={{ required: true }}
              defaultValue={null}
              render={({ field: { onChange, ...rest } }) => (
                <Autocomplete
                  {...rest}
                  options={priceGroupResponse}
                  value={getValues().priceGroup}
                  getOptionLabel={(option: any) =>
                    (option && `Price ${option.number} ${option.name ? `- ${option.name}` : ''}`) || ''
                  }
                  isOptionEqualToValue={(option, value) => option.masterPriceGroupId == value.masterPriceGroupId}
                  onChange={(_, value) => onChange(value)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      label='Price Group'
                      placeholder='Enter Price Group'
                      error={Boolean(errors?.priceGroup)}
                      helperText={errors?.priceGroup ? 'This is required' : ''}
                      fullWidth
                    />
                  )}
                />
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name='coa'
              rules={{ required: true }}
              defaultValue={null}
              render={({ field: { onChange, ...rest } }) => (
                <Autocomplete
                  {...rest}
                  options={resDataCoa?.data ?? []}
                  getOptionLabel={(option: TListCoa) => `${option.code} - ${option.name}` || ''}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(_, value) => onChange(value)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      label='COA Customer'
                      size='small'
                      onChange={e => onSeachCoa(e.target.value)}
                      onBlur={() => setSearchCoa('')}
                      error={Boolean(errors?.coa)}
                      helperText={errors?.coa ? 'This is required' : ''}
                      fullWidth
                    />
                  )}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              control={control}
              name='tax'
              defaultValue={null}
              rules={{
                required: {
                  value: true,
                  message: 'This Fiels Is Required'
                }
              }}
              render={({ field: { onChange, ...rest } }) => (
                <Autocomplete
                  {...rest}
                  options={dataTax?.data || []}
                  getOptionLabel={(option: IListTax) => option.name || ''}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(_, value) => onChange(value)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      label='Tax'
                      size='small'
                      placeholder='Enter Tax'
                      onChange={e => handleTaxSearch(e.target.value)}
                      onBlur={() => setSearchTax('')}
                      error={Boolean(get(errors, `tax`, null))}
                      helperText={errors?.tax?.message}
                    />
                  )}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              control={control}
              name='payment'
              defaultValue={null}
              rules={{
                required: {
                  value: true,
                  message: 'This Fiels Is Required'
                }
              }}
              render={({ field: { onChange, ...rest } }) => (
                <Autocomplete
                  {...rest}
                  options={dataPayment?.data || []}
                  getOptionLabel={(option: IListTax) => option.name || ''}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(_, value) => onChange(value)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      label='Payment Term'
                      size='small'
                      placeholder='Enter Payment Term'
                      onChange={e => handlePaymentSearch(e.target.value)}
                      onBlur={() => setSearchPaymentTerm('')}
                      error={Boolean(get(errors, `payment`, null))}
                      helperText={errors?.payment?.message}
                    />
                  )}
                />
              )}
            />
          </Grid>
          {fields.map((field, index) => (
            <Grid item xs={12} key={field.id}>
              <Stack direction='row' spacing={5}>
                <Controller
                  control={control}
                  name={`contacts.${index}.name` as const}
                  defaultValue={field.name}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      size='small'
                      className='form-control'
                      label='Contact'
                      placeholder='Enter Customer Contact Name'
                      fullWidth
                    />
                  )}
                />
                <Controller
                  control={control}
                  name={`contacts.${index}.phoneNo` as const}
                  defaultValue={field.phoneNo}
                  rules={{ maxLength: 15, pattern: /^(08|02).{8,13}$/ }}
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      type='tel'
                      size='small'
                      className='form-control'
                      label='No Telp'
                      placeholder='Enter Customer Phone Number'
                      fullWidth
                      onChange={e => {
                        if (/^(\+)?[0-9]*$/.test(e.target.value)) {
                          onChange(e.target.value)
                        }
                      }}
                      error={Boolean(get(errors, `contacts.${index}.phoneNo`, null))}
                      helperText={
                        get(errors, `contacts.${index}.phoneNo`, null)
                          ? get(errors, `contacts.${index}.phoneNo.type`, null) === 'maxLength'
                            ? 'Max length is 15 characters'
                            : 'Please input valid number'
                          : ''
                      }
                    />
                  )}
                />
                <Controller
                  control={control}
                  name={`contacts.${index}.email` as const}
                  rules={{ pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g }}
                  defaultValue={field.email}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      size='small'
                      className='form-control'
                      label='Email'
                      placeholder='Enter Customer Email'
                      fullWidth
                      error={Boolean(get(errors, `contacts.${index}.email`, null))}
                      helperText={get(errors, `contacts.${index}.email`, null) ? 'Please input a valid email' : ''}
                      onKeyDown={e => /[^a-z0-9\.@\_\-]/i.test(e.key) && e.preventDefault()}
                    />
                  )}
                />
                <IconButton
                  color='error'
                  sx={{ ml: 5 }}
                  onClick={() => {
                    remove(index)
                  }}
                >
                  <Delete />
                </IconButton>
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Button
          size='large'
          variant='outlined'
          startIcon={<Add />}
          onClick={() => {
            append({
              name: '',
              phoneNo: '',
              email: ''
            })
          }}
        >
          Add More Contact
        </Button>
        <Box display='flex' justifyContent='flex-end' columnGap={4}>
          <LoadingButton
            size='large'
            variant='outlined'
            disabled={loadingUpdate}
            loading={isNavigatingBack}
            onClick={() => {
              router.back()
              setIsNavigatingBack(true)
            }}
          >
            Cancel
          </LoadingButton>
          <LoadingButton loading={loadingUpdate} size='large' type='submit' variant='contained'>
            Submit
          </LoadingButton>
        </Box>
      </Box>
    )
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Edit Customer' />
        <CardContent>{renderContent()}</CardContent>
      </Card>
    </Stack>
  )
}

export default EditCustomer
