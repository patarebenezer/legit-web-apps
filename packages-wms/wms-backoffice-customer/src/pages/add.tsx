/* React Imports */
import React, { useEffect, useState } from 'react'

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
  useAddCustomer,
  useGetCustomerPriceGroup,
  useGetTaxList,
  useGetListPaymentTerm,
  useGetListCoa
} from 'src/hooks'

/* Type Imports */
import type { IAddCustomerFormInput, IListPriceGroup, IPropsAdd, IListTax, TListCoa } from 'src/types'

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
    Add New Customer
  </Typography>
]

const AddCustomer: React.FC<IPropsAdd> = props => {
  const { dynamicRoute } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [selectedPriceGroup, setSelectedPriceGroup] = useState(null)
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
    formState: { errors }
  } = useForm<IAddCustomerFormInput>({
    defaultValues: {
      code: '',
      name: '',
      address: '',
      priceGroup: null,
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

  /* Mutations */
  const { mutate: mutation, isLoading: loadingSubmit } = useAddCustomer()

  /* Queries */
  const { data } = useGetCustomerPriceGroup()
  const { data: dataTax } = useGetTaxList({ name: searchTax })
  const { data: dataPayment } = useGetListPaymentTerm({ name: searchPaymentTerm })
  const { data: resDataCoa } = useGetListCoa({ search: searchCoa })

  /* Functions */
  const handleTaxSearch = debounce((value: string) => setSearchTax(value), 1000)
  const handlePaymentSearch = debounce((value: string) => setSearchPaymentTerm(value), 1000)
  const onSeachCoa = debounce((text: string) => {
    setSearchCoa(text)
  }, 1000)

  const onSubmit = (data: IAddCustomerFormInput) => {
    const payload = {
      code: data.code,
      name: data.name,
      address: data.address,
      masterPriceGroupId: data.priceGroup?.masterPriceGroupId ?? '',
      externalTaxId: data?.tax?.id_odoo.toString() ?? '',
      externalTaxCode: data?.tax?.name ?? '',
      externalTaxDesc: data?.tax?.name ?? '',
      externalPaymentTermId: data?.payment?.id_odoo.toString() ?? '',
      externalPaymentTermCode: data?.payment?.name ?? '',
      externalPaymentTermDesc: data?.payment?.name ?? '',
      accountId: data?.coa?.id as number,
      contacts: removeEmptyFields(data.contacts)
    }

    mutation(
      { ...payload },
      {
        onSuccess(data) {
          if (data) {
            router.push(`/wms/customer`)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Customer Successfully Added'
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

  /* Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  /* Variables */
  const priceGroupResponse = data?.data?.data.filter((item: IListPriceGroup) => item.active) ?? []

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New Customer' />
        <CardContent>
          <Box component='form' onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='code'
                  defaultValue=''
                  rules={{ required: 'This is required' }}
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      size='small'
                      label='Customer Code'
                      fullWidth
                      placeholder='Enter Customer Code'
                      onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                      error={Boolean(errors.code)}
                      helperText={errors.code ? errors.code.message : ''}
                    />
                  )}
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
                  render={({ field: { onChange } }) => (
                    <Autocomplete
                      options={priceGroupResponse}
                      value={selectedPriceGroup}
                      getOptionLabel={(option: any) =>
                        (option && `Price ${option.number} ${option.name ? `- ${option.name}` : ''}`) || ''
                      }
                      isOptionEqualToValue={(option, value) => option.masterPriceGroupId == value.masterPriceGroupId}
                      onChange={(_, value: any) => {
                        onChange(value)
                        setSelectedPriceGroup(value)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Price Group'
                          placeholder='Enter Price Group'
                          error={Boolean(get(errors, `priceGroup`, null))}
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
                          onBlur={() => onSeachCoa('')}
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
                          onBlur={() => handleTaxSearch('')}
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
                          onBlur={() => handlePaymentSearch('')}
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
                disabled={loadingSubmit}
                loading={isNavigatingBack}
                onClick={() => {
                  router.back()
                  setIsNavigatingBack(true)
                }}
              >
                Cancel
              </LoadingButton>
              <LoadingButton loading={loadingSubmit} size='large' type='submit' variant='contained'>
                Submit
              </LoadingButton>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default AddCustomer
