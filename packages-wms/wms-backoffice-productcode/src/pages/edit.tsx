/* React Imports */
import React, { useState, useCallback, useEffect, useMemo } from 'react'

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
import { useForm, Controller } from 'react-hook-form'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useGetDetailProductCode, useUpdateProductCode, useGetListCoa } from 'src/hooks'
import { debounce } from 'lodash'

/* Type Imports */
import type { IUpdateProductCodeFormInput, TListCoa } from 'src/types'

type IProps = {
  masterProductCodeId: string
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/product-code' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Link key='3' href='/wms/product-code' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Product Code</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit Product Code
  </Typography>
]

const UpdateProductCode: React.FC<IProps> = props => {
  const { masterProductCodeId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [searchCoa, setSearchCoa] = useState<string>('')

  /* Mutations */
  const { mutate: mutation, isLoading: loadingUpdate } = useUpdateProductCode({ masterProductCodeId })

  /* Queries */
  const detailProductCode = useGetDetailProductCode({ masterProductCodeId })
  const { data, isSuccess } = detailProductCode

  const { data: resDataCoa } = useGetListCoa({ search: searchCoa })

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IUpdateProductCodeFormInput>({
    defaultValues: {
      code: data?.data?.data?.code || '',
      description: data?.data?.data?.description || ''
    }
  })

  /* Effects */
  useEffect(() => {
    if (isSuccess) {
      const resDetail = data?.data?.data
      setValue('code', resDetail?.code)
      setValue('description', resDetail?.description)

      const expense = resDetail.accounts.filter(el => el.type === 'ACCOUNT_EXPENSE')[0]
      const valuation = resDetail.accounts.filter(el => el.type === 'STOCK_VALUATION')[0]
      const income = resDetail.accounts.filter(el => el.type === 'ACCOUNT_INCOME')[0]
      setValue(
        'coaExpense',
        expense ? { code: expense.code, companyCode: expense.type, id: expense.id, name: expense.name } : null
      )
      setValue(
        'coaValuation',
        valuation ? { code: valuation.code, companyCode: valuation.type, id: valuation.id, name: valuation.name } : null
      )
      setValue(
        'coaIncome',
        income ? { code: income.code, companyCode: income.type, id: income.id, name: income.name } : null
      )
    }
  }, [data?.data?.data, isSuccess, setValue])

  /* Functions */
  const onSeachCoa = debounce((text: string) => {
    setSearchCoa(text)
  }, 1000)

  const onSubmit = useCallback(
    (val: IUpdateProductCodeFormInput) => {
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
                    msg: 'Product Code Successfully Edited'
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

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Edit Product Code' />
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
                        placeholder='Enter Product Code'
                        onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                        error={Boolean(errors.code)}
                        helperText={errors.code ? errors.code.message : ''}
                        fullWidth
                        disabled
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
                        placeholder='Enter Description'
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
                    disabled={loadingUpdate}
                  >
                    Cancel
                  </LoadingButton>
                </Grid>
                <Grid item>
                  <LoadingButton type='submit' variant='contained' loading={loadingUpdate}>
                    Submit
                  </LoadingButton>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Stack>
    )
  }, [
    handleSubmit,
    onSubmit,
    control,
    isNavigatingBack,
    loadingUpdate,
    errors.code,
    errors.description,
    errors?.coaIncome,
    errors?.coaExpense,
    errors?.coaValuation,
    resDataCoa?.data,
    onSeachCoa,
    router
  ])

  return isSuccess ? RenderMain : null
}

export default UpdateProductCode
