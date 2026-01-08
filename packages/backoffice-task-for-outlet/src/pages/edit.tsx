import { NavigateNext } from '@mui/icons-material'
import {
  Autocomplete,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Link,
  TextField,
  Typography
} from '@mui/material'
import { isEmpty } from 'lodash'
import { useCallback, useMemo, useContext, useState, useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { AddFormProps, UpdateTaskForOutletParams, kpiProps, repeatProps } from 'src/types'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useGetDetailTaskForOutlet, useGetListBrand, useGetListOutlet, useUpdateTaskForOutlet } from 'src/hooks'
import ModalListBrand from 'src/components/ModalBrand'
import columns from './column'
import ModalListOutlet from 'src/components/ModalOutlet'
import columnsOutlet from './columnOutlet'
import * as Utils from '@backoffice/utils'

const kpiOptions: kpiProps[] = [
  {
    label: 'Sales',
    value: 'SALES'
  },
  {
    label: 'Frequency',
    value: 'FREQUENCY'
  }
]

const repeatOptions: repeatProps[] = [
  {
    label: 'No Repeat',
    value: '-'
  },
  {
    label: 'Daily',
    value: 'DAILY'
  },
  {
    label: 'Weekly',
    value: 'WEEKLY'
  },
  {
    label: 'Monthly',
    value: 'MONTHLY'
  },
  {
    label: 'Yearly',
    value: 'YEARLY'
  }
]

const EditPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const canManage = ability.can('MANAGE', router.pathname)
  const [outletBrand, setOutletBrand] = useState<any>([])
  const {
    handleSubmit,
    register,
    setValue,
    watch,
    reset,
    control,
    formState: { errors }
  } = useForm<AddFormProps>({
    defaultValues: {
      name: '',
      kpiType: null,
      maxTargeted: '',
      startAt: '',
      endAt: '',
      repeatType: null,
      outlets: []
    }
  })

  const watchValue = watch()
  const { id } = router.query

  // const listDataOutletByBrand = useGetOutletByBrand()
  const { data: detailDataOutlet } = useGetDetailTaskForOutlet(id as string)
  const updateMutation = useUpdateTaskForOutlet(id as string)
  const [openModalBrand, setOpenModalBrand] = useState<boolean>(false)
  const [openModalOutlet, setOpenModalOutlet] = useState<boolean>(false)
  const [paramsBrand, setParamsBrand] = useState<any>()
  const { data: listBrand } = useGetListBrand()
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const toggleModalBrand = useCallback(() => {
    setOpenModalBrand(!openModalBrand)
  }, [openModalBrand])
  const toggleModalOutlet = useCallback(() => {
    setOpenModalOutlet(!openModalOutlet)
  }, [openModalOutlet])
  const submit = useCallback(
    (data: AddFormProps, draft: boolean) => {
      const brands = data.brands.map((item: any) => ({
        brandId: item.brandId,
        brandName: item.brandName
      }))

      const payload: UpdateTaskForOutletParams = {
        name: data.name,
        kpiType: (data?.kpiType as kpiProps)?.value ?? data?.kpiType?.toString(),
        maxTargeted: data.maxTargeted,
        startAt: data.startAt,
        endAt: data.endAt,
        repeatType: (data?.repeatType as kpiProps)?.value ?? data?.repeatType?.toString(),
        outlets: watchValue?.outlets?.map((e: any) => ({
          outletId: !e.outletId ? e.id : e.outletId,
          outletName: e.outletName,
          outletCode: e.outletCode,
          brandId: e.brandId,
          brandName: e.brandName
        })),
        brands
      }

      try {
        updateMutation.mutate(payload, {
          onSuccess(data) {
            if (data?.status === 200) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: draft ? 'Success Save as Draft' : 'Success Edit Task'
                })
              )
              reset()
              router.push(`/task-for-outlet`)
            }
          },
          onError(err) {
            console.error('err>>response>>submit', err)
          }
        })
      } catch (error) {
        console.error('err>>response>>submit', error)
      }
    },
    [outletBrand, updateMutation, dispatch, reset, router]
  )

  const onSubmit = useCallback(
    (data: AddFormProps) => {
      submit(data, false)
    },
    [submit]
  )

  const onDraft = useCallback(() => {
    submit(watchValue, true)
  }, [submit, watchValue])

  const breadcrumbs = useMemo(
    () => [
      <Link key='1' href='/'>
        <Typography>Home</Typography>
      </Link>,
      <Link key='2' href='/'>
        <Typography>CMS</Typography>
      </Link>,
      <Link key='3' href='/task-for-outlet'>
        <Typography>Task For Outlet</Typography>
      </Link>,
      <Typography key='4' fontWeight='600'>
        Edit Task
      </Typography>
    ],
    []
  )

  console.log('detailDataOutlet?.data', detailDataOutlet?.data)
  useEffect(() => {
    if (!isEmpty(detailDataOutlet?.data)) {
      setValue('name', detailDataOutlet?.data?.name)
      setValue('kpiType', detailDataOutlet?.data?.kpiType)
      setValue('maxTargeted', detailDataOutlet?.data?.maxTargeted)
      setValue('startAt', detailDataOutlet?.data?.startAt)
      setValue('endAt', detailDataOutlet?.data?.endAt)
      setValue('repeatType', detailDataOutlet?.data?.repeatType)
      setValue(
        'brands',
        detailDataOutlet?.data?.brands?.length === 0
          ? listBrand?.data?.map(({ brandId, brandName }: { brandId: number; brandName: string }) => ({
              brandId,
              brandName
            }))
          : (
              listBrand?.data?.filter(
                (e: any) => detailDataOutlet?.data?.brands?.find((f: any) => e?.brandId === f?.brandId)
              ) ?? []
            ).map(({ brandId, brandName }: { brandId: number; brandName: string }) => ({ brandId, brandName }))
      )
      setValue('outlets', detailDataOutlet?.data?.outlets)
      setParamsBrand(detailDataOutlet?.data?.brands?.map((item: any) => item?.brandId))
    } else {
      setOutletBrand(watchValue.outlets)
    }
  }, [detailDataOutlet?.data, listBrand?.data, setValue])

  const getFormattedDate = () => {
    const today = new Date()
    const month = (today.getMonth() + 1).toString().padStart(2, '0')
    const day = today.getDate().toString().padStart(2, '0')
    const formattedDate = `${today.getFullYear()}-${month}-${day}`
    return formattedDate
  }

  const [inputNumber, setInputNumber] = useState('')

  const formatNumber = (number: any) => {
    const parsedNumber = parseInt(number)

    if (isNaN(parsedNumber)) {
      return ''
    }

    return parsedNumber.toLocaleString('id-ID', { maximumFractionDigits: 0 })
  }

  const separatorMaxTarget = (value: any) => {
    setValue('maxTargeted', value.replace(/\./g, ''))
    const sanitizedInput = value.replace(/[^0-9]/g, '')
    setInputNumber(sanitizedInput ?? 0)
  }

  const renderMain = useMemo(() => {
    return (
      <Box>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <form onSubmit={handleSubmit(data => onSubmit(data))}>
          <Card>
            <CardHeader title='Edit Task' />
            <CardHeader title='Outlet Information' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12} md={7}>
                  <Controller
                    name='name'
                    control={control}
                    defaultValue={detailDataOutlet?.data?.name || ''}
                    render={({ field }) => (
                      <TextField
                        id='name'
                        label='Task Name'
                        fullWidth
                        {...field}
                        onChange={e => {
                          field.onChange(e)
                          setValue('name', e.target.value)
                        }}
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={7}>
                  <Autocomplete
                    id='brands'
                    multiple
                    readOnly
                    limitTags={3}
                    value={watchValue?.brands || []}
                    options={watchValue?.brands || []}
                    onChange={(_, value) => setValue('brands', value)}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    getOptionLabel={option => option?.brandName}
                    isOptionEqualToValue={(option, value) => option?.brandId === value?.brandId}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Brand'
                        required={isEmpty(watchValue?.brands)}
                        onClick={toggleModalBrand}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <Autocomplete
                    id='outlets'
                    multiple
                    readOnly
                    limitTags={3}
                    value={watchValue?.outlets || []}
                    options={watchValue?.outlets || []}
                    onChange={(_, value) => setValue('outlets', value)}
                    getOptionLabel={option => option?.outletName}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Outlets'
                        required={isEmpty(watchValue?.outlets)}
                        onClick={toggleModalOutlet}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <CardHeader title='Tasks' sx={{ marginLeft: '-1rem' }} />
                  <Controller
                    {...register('kpiType')}
                    name='kpiType'
                    control={control}
                    defaultValue={detailDataOutlet?.data?.kpiType || null}
                    render={({ field }) => (
                      <Autocomplete
                        {...field}
                        id='kpiType'
                        value={
                          kpiOptions.find(
                            option =>
                              option.value === (typeof field.value === 'string' ? field.value : field.value?.value)
                          ) || null
                        }
                        options={kpiOptions}
                        onChange={(_, value) => setValue('kpiType', value)}
                        getOptionLabel={option => option.label}
                        isOptionEqualToValue={(option, value) => option.value === value?.value}
                        renderInput={params => <TextField {...params} label='KPI Type' required />}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <Controller
                    name='maxTargeted'
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id='maxTargeted'
                        label='Max Target'
                        fullWidth
                        required
                        value={formatNumber(watchValue.maxTargeted)}
                        onChange={e => separatorMaxTarget(e.target.value)}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <CardHeader title='Time Information' sx={{ marginLeft: '-1rem' }} />
                  <Controller
                    name='startAt'
                    control={control}
                    defaultValue={detailDataOutlet?.data?.startAt || ''}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id='startAt'
                        label='Start At'
                        type='date'
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        // inputProps={{ min: getFormattedDate() }}
                        required
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <Controller
                    name='endAt'
                    control={control}
                    defaultValue={detailDataOutlet?.data?.endAt || ''}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id='endAt'
                        label='End At'
                        type='date'
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        // inputProps={{ min: getFormattedDate() }}
                        required
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <Controller
                    {...register('repeatType')}
                    name='repeatType'
                    control={control}
                    defaultValue={detailDataOutlet?.data?.repeatType || null}
                    render={({ field }) => (
                      <Autocomplete
                        {...field}
                        id='repeatType'
                        value={
                          repeatOptions.find(
                            option =>
                              option.value === (typeof field.value === 'string' ? field.value : field.value?.value)
                          ) || null
                        }
                        options={repeatOptions}
                        onChange={(_, value) => setValue('repeatType', value)}
                        getOptionLabel={option => option.label}
                        isOptionEqualToValue={(option, value) => option.value === value?.value}
                        renderInput={params => <TextField {...params} label='Repeat Type' required />}
                      />
                    )}
                  />
                </Grid>
              </Grid>
              <Box display='flex' justifyContent='end' mt={4}>
                <Box display='flex' gap={4}>
                  <Button variant='outlined' onClick={() => router.push('/task-for-outlet')}>
                    Cancel
                  </Button>

                  <Button type='submit' variant='contained' disabled={updateMutation?.isLoading}>
                    {updateMutation?.isLoading ? 'Loading..' : 'Save Changes'}
                  </Button>
                </Box>
                {canManage && (
                  <Button variant='outlined' onClick={onDraft}>
                    Save as Draft
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </form>
        <ModalListBrand
          openModal={openModalBrand}
          toggle={toggleModalBrand}
          column={columns()}
          data={listBrand?.data}
          dataSelected={watchValue?.brands}
          onSelectData={data => {
            setValue('brands', data)
            setParamsBrand(data?.map(item => item?.brandId))
            setValue('outlets', null)
          }}
        />

        <ModalListOutlet
          openModal={openModalOutlet}
          toggle={toggleModalOutlet}
          column={columnsOutlet()}
          data={listOutlets?.data}
          dataSelected={watchValue?.outlets}
          onSelectData={data => {
            setValue('outlets', data)
          }}
        />
      </Box>
    )
  }, [
    ability,
    breadcrumbs,
    canManage,
    control,
    detailDataOutlet?.data?.endAt,
    detailDataOutlet?.data?.kpiType,
    detailDataOutlet?.data?.maxTargeted,
    detailDataOutlet?.data?.name,
    detailDataOutlet?.data?.repeatType,
    detailDataOutlet?.data?.startAt,
    handleSubmit,
    listBrand?.data,
    listOutlets?.data,
    onDraft,
    onSubmit,
    openModalBrand,
    openModalOutlet,
    register,
    router,
    setValue,
    toggleModalBrand,
    toggleModalOutlet,
    watchValue?.brands,
    watchValue?.outlets
  ])

  return renderMain
}

export default EditPage
