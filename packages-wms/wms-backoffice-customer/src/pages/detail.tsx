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
  Breadcrumbs,
  Typography,
  CircularProgress,
  Autocomplete
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { get } from 'lodash'
import { useFieldArray, useForm, Controller } from 'react-hook-form'
import {
  useGetDetailCustomer,
  useGetCustomerPriceGroup,
  useGetTaxList,
  useGetListPaymentTerm,
  useGetListCoa
} from 'src/hooks'

/* Type Imports */
import type { IListPriceGroup, IPropsContactCustomer, IListTax, TListCoa } from 'src/types'

type IProps = {
  customerId: string
}

interface IFormInput {
  code: string | null
  name: string | null
  address: string | null
  priceGroup: any
  tax: IListTax | null
  payment: IListTax | null
  coa: TListCoa | null
  contacts: IPropsContactCustomer[]
}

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
    Detail Customer
  </Typography>
]

const DetailCustomer: React.FC<IProps> = props => {
  const { customerId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()
  const {
    control,
    register,
    setValue,
    getValues,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      code: '',
      name: '',
      address: '',
      priceGroup: null,
      contacts: [
        {
          name: '',
          phoneNo: '',
          email: ''
        }
      ]
    }
  })
  const { fields } = useFieldArray({ name: 'contacts', control })

  /* Queries */
  const { data } = useGetCustomerPriceGroup()
  const dataDetailCustomer = useGetDetailCustomer({ customerId })
  const {
    data: detailCustomer,
    isSuccess: isGetDetailCustomerSuccess,
    isLoading: isLoadingDetailCustomer
  } = dataDetailCustomer
  const { data: dataTax } = useGetTaxList({ name: '' })
  const { data: dataPayment } = useGetListPaymentTerm({ name: '' })
  const { data: resDataCoa } = useGetListCoa({ search: '' })

  /* Variables */
  const priceGroupResponse = useMemo(() => data?.data?.data ?? [], [data?.data?.data])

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
      setValue('payment', dataPayment?.data.find(el => el.name === res?.externalPaymentTermCode) as IListTax)
      setValue('tax', dataTax?.data.find(el => el.name === res?.externalTaxCode) as IListTax)
      setValue(
        'coa',
        res.accountId
          ? { companyCode: res.accountCode, code: res.accountCode, name: res.accountName, id: res.accountId }
          : null
      )
    }
  }, [
    dataPayment?.data,
    dataTax?.data,
    detailCustomer?.data?.data,
    detailCustomer?.data?.data.address,
    detailCustomer?.data?.data.code,
    detailCustomer?.data?.data.contacts,
    detailCustomer?.data?.data.masterPriceGroupNumber,
    detailCustomer?.data?.data.name,
    isGetDetailCustomerSuccess,
    priceGroupResponse,
    resDataCoa?.data,
    setValue
  ])

  /* Render Functions */
  const renderContent = () => {
    if (isLoadingDetailCustomer) {
      return (
        <Grid container direction='column' justifyContent='center' alignItems='center'>
          <CircularProgress />
        </Grid>
      )
    }
    return (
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
            disabled
          />
        </Grid>
        <Grid item xs={6}>
          <Autocomplete
            placeholder='Price Group'
            options={[]}
            value={getValues().priceGroup}
            getOptionLabel={(option: any) =>
              (option && `Price ${option.number} ${option.name ? `- ${option.name}` : ''}`) || ''
            }
            disabled
            renderInput={params => (
              <TextField {...params} size='small' label='Price Group' placeholder='Enter Price Group' fullWidth />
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
                disabled
                renderInput={params => <TextField {...params} label='COA Customer' size='small' fullWidth />}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            control={control}
            name='tax'
            defaultValue={null}
            render={({ field: { onChange, ...rest } }) => (
              <Autocomplete
                {...rest}
                disabled
                options={dataTax?.data || []}
                getOptionLabel={(option: IListTax) => option.name || ''}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onChange={(_, value) => onChange(value)}
                renderInput={params => (
                  <TextField {...params} label='Tax' size='small' placeholder='Enter Tax' disabled />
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
            render={({ field: { onChange, ...rest } }) => (
              <Autocomplete
                {...rest}
                disabled
                options={dataPayment?.data || []}
                getOptionLabel={(option: IListTax) => option.name || ''}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onChange={(_, value) => onChange(value)}
                renderInput={params => (
                  <TextField {...params} label='Payment Term' size='small' placeholder='Enter Payment Term' disabled />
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
                    disabled
                  />
                )}
              />
              <Controller
                control={control}
                name={`contacts.${index}.phoneNo` as const}
                defaultValue={field.phoneNo}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size='small'
                    className='form-control'
                    label='No Telp'
                    placeholder='Enter Customer Phone Number'
                    fullWidth
                    disabled
                  />
                )}
              />
              <Controller
                control={control}
                name={`contacts.${index}.email` as const}
                defaultValue={field.email}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size='small'
                    className='form-control'
                    label='Email'
                    placeholder='Enter Customer Email'
                    fullWidth
                    disabled
                  />
                )}
              />
            </Stack>
          </Grid>
        ))}
      </Grid>
    )
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Customer' />
        <CardContent>
          <Box>
            {renderContent()}
            <Box display='flex' justifyContent='flex-end' columnGap={4}>
              <LoadingButton
                size='large'
                variant='contained'
                loading={isNavigatingBack}
                onClick={() => {
                  router.back()
                  setIsNavigatingBack(true)
                }}
              >
                Back
              </LoadingButton>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailCustomer
