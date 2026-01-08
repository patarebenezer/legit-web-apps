/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Breadcrumbs,
  Typography,
  Stack,
  Autocomplete
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { useAddProductCode, useGetListCoa } from 'src/hooks'
import { debounce } from 'lodash'

/* Type Imports */
import type { IAddProductCodeFormInput, IPropsAdd, TListCoa } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/product-code'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/product-code'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product Code
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add Product Code
  </Typography>
]

const AddProductCode: React.FC<IPropsAdd> = props => {
  const { dynamicRoute } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [searchCoa, setSearchCoa] = useState<string>('')

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<IAddProductCodeFormInput>({
    defaultValues: {
      code: '',
      description: '',
      coaExpense: null,
      coaIncome: null,
      coaValuation: null
    }
  })

  /** Queries */
  const { data: resDataCoa } = useGetListCoa({ search: searchCoa })

  /* Mutations */
  const { mutate: mutation, isLoading: loadingSubmit } = useAddProductCode()

  /* Functions */
  const onSeachCoa = debounce((text: string) => {
    setSearchCoa(text)
  }, 1000)

  const onSubmit = useCallback(
    (val: IAddProductCodeFormInput) => {
      const payload = {
        code: val.code,
        description: val.description,
        incomeAccountId: val.coaIncome?.id as number,
        expenseAccountId: val.coaExpense?.id as number,
        stockValuationAccountId: val.coaValuation?.id as number
      }

      try {
        mutation(
          {
            ...payload
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/wms/product-code`)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Product Code Successfully Added'
                  })
                )
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutation, router]
  )

  /* Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New Product Code' />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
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
                      label='Product Code'
                      fullWidth
                      placeholder='Product Code'
                      onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                      error={Boolean(errors.code)}
                      helperText={errors.code ? errors.code.message : ''}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='description'
                  defaultValue=''
                  rules={{ required: 'This is required' }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label='Description'
                      fullWidth
                      placeholder='Description'
                      error={Boolean(errors.description)}
                      helperText={errors.description ? errors.description.message : ''}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='coaIncome'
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
                          label='COA Income'
                          onChange={e => onSeachCoa(e.target.value)}
                          onBlur={() => onSeachCoa('')}
                          error={Boolean(errors?.coaIncome)}
                          helperText={errors?.coaIncome ? 'This is required' : ''}
                          fullWidth
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='coaExpense'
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
                          label='COA Expense'
                          onChange={e => onSeachCoa(e.target.value)}
                          onBlur={() => onSeachCoa('')}
                          error={Boolean(errors?.coaExpense)}
                          helperText={errors?.coaExpense ? 'This is required' : ''}
                          fullWidth
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='coaValuation'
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
                          label='COA Valuation'
                          onChange={e => onSeachCoa(e.target.value)}
                          onBlur={() => onSeachCoa('')}
                          error={Boolean(errors?.coaValuation)}
                          helperText={errors?.coaValuation ? 'This is required' : ''}
                          fullWidth
                        />
                      )}
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Grid display='flex' justifyContent='flex-end' gap={3}>
              <Grid item>
                <LoadingButton
                  variant='outlined'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                  disabled={loadingSubmit}
                >
                  Cancel
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton type='submit' variant='contained' loading={loadingSubmit}>
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default AddProductCode
