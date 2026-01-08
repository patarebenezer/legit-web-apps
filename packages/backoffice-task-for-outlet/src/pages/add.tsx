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
import { useCallback, useMemo, useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { AddFormProps, CreateTaskForOutletParams, kpiProps, repeatProps } from 'src/types'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

import * as Utils from '@backoffice/utils'
import ModalConfirm from 'src/components/ModalConfirm'
import { useCreateTaskForOutlet, useGetListBrand, useGetListOutlet } from 'src/hooks'
import ModalListBrand from 'src/components/ModalBrand'
import ModalListOutlet from 'src/components/ModalOutlet'
import columnsOutlet from './columnOutlet'
import columns from './column'

const kpiOptions: kpiProps[] = [
  {
    label: 'Total Sales (Rp)',
    value: 'SALES'
  },
  {
    label: 'Total Transactions (qty)',
    value: 'FREQUENCY'
  }
]

const repeatOptions: repeatProps[] = [
  {
    label: 'No Repeat',
    value: 'null'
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

const AddPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const canManage = ability.can('MANAGE', router.pathname)

  const {
    register,
    setValue,
    watch,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<AddFormProps>()

  const watchValue = watch()

  const createMutation = useCreateTaskForOutlet()
  const [isModalConfirmOpen, setIsModalConfirmOpen] = useState<boolean>(false)
  const [openModalBrand, setOpenModalBrand] = useState<boolean>(false)
  const [openModalOutlet, setOpenModalOutlet] = useState<boolean>(false)
  const [paramsBrand, setParamsBrand] = useState<any>()
  const { data: listBrand } = useGetListBrand()
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const toggleModalConfirm = () => {
    setIsModalConfirmOpen(prev => !prev)
  }

  const toggleModalBrand = useCallback(() => {
    setOpenModalBrand(!openModalBrand)
  }, [openModalBrand])
  const toggleModalOutlet = useCallback(() => {
    setOpenModalOutlet(!openModalOutlet)
  }, [openModalOutlet])

  const onConfirm = useCallback(
    (val: any) => {
      if (val?.name?.length < 1) {
        setIsModalConfirmOpen(false)
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Harap isi task name'
          })
        )
      }
      if (Number(val?.maxTargeted) === 0) {
        setIsModalConfirmOpen(false)
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Minimal Max Target adalah 1'
          })
        )
      }
      toggleModalConfirm()
    },
    [dispatch]
  )

  const submit = useCallback(
    (data: AddFormProps, draft: boolean) => {
      const repeatTypeValue = (data.repeatType as kpiProps)?.value
      const repeatType = repeatTypeValue === 'null' ? null : repeatTypeValue
      const brands = data.brands.map((item: any) => ({
        brandId: item.brandId,
        brandName: item.brandName
      }))
      const payload: CreateTaskForOutletParams = {
        name: data.name,
        kpiType: (data.kpiType as kpiProps)?.value || '',
        maxTargeted: data.maxTargeted,
        startAt: data.startAt,
        endAt: data.endAt,
        repeatType: repeatType ?? '-',
        outlets: data.outlets.map((e: any) => ({
          outletId: e.id,
          outletName: e.outletName,
          outletCode: e.outletCode,
          brandId: e.brandId,
          brandName: e.brandName
        })),
        brands
      }

      try {
        createMutation.mutate(payload, {
          onSuccess(data) {
            if (data?.status === 200) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: draft ? 'Success Save as Draft' : 'Success Add Task'
                })
              )
              reset()
              toggleModalConfirm()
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
    [createMutation, dispatch, reset, router]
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
        Add Task
      </Typography>
    ],
    []
  )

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
        <Card>
          <CardHeader title='Add Task' />
          <CardHeader title='Outlet Information' />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={12} md={7}>
                  <TextField
                    id='name'
                    label='Task Name'
                    fullWidth
                    value={watchValue.name}
                    onChange={e => setValue('name', e.target.value)}
                    required
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <Autocomplete
                    id='brand'
                    multiple
                    readOnly
                    limitTags={3}
                    value={watchValue?.brands || []}
                    options={watchValue?.brands || []}
                    onChange={(_, value) => setValue('brands', value)}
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
                    id='outlet'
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
                        label='Outlet'
                        required={isEmpty(watchValue?.outlets)}
                        onClick={toggleModalOutlet}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <CardHeader title='Tasks' sx={{ marginLeft: '-1rem' }} />
                  <Autocomplete
                    id='kpiType'
                    value={watchValue.kpiType as kpiProps}
                    options={kpiOptions}
                    onChange={(_, value) => setValue('kpiType', value)}
                    getOptionLabel={option => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    renderInput={params => <TextField {...params} label='KPI Type' required />}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <TextField
                    id='maxTargeted'
                    label='Max Target'
                    fullWidth
                    value={formatNumber(inputNumber)}
                    onChange={e => separatorMaxTarget(e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={7}>
                  <CardHeader title='Time Information' sx={{ marginLeft: '-1rem' }} />
                  <TextField
                    id='startAt'
                    label='Start At'
                    type='date'
                    fullWidth
                    value={watchValue.startAt}
                    onChange={e => setValue('startAt', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ min: getFormattedDate() }}
                    required
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <TextField
                    id='endAt'
                    label='End At'
                    type='date'
                    fullWidth
                    value={watchValue.endAt}
                    InputLabelProps={{ shrink: true }}
                    required
                    {...register('endAt', {
                      validate: value => value >= watchValue.startAt
                    })}
                    error={!isEmpty(errors.endAt?.type)}
                    inputProps={{ min: getFormattedDate() }}
                    helperText={errors.endAt?.type === 'validate' && 'Invalid date'}
                  />
                </Grid>

                <Grid item xs={12} md={7}>
                  <Autocomplete
                    id='repeatType'
                    value={watchValue.repeatType as kpiProps}
                    options={repeatOptions}
                    onChange={(_, value) => setValue('repeatType', value)}
                    getOptionLabel={option => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    renderInput={params => <TextField {...params} label='Repeat Type' required />}
                  />
                </Grid>
              </Grid>
              <Box display='flex' justifyContent='end' mt={4}>
                <Box display='flex' gap={4}>
                  <Button variant='outlined' onClick={() => router.push('/task-for-outlet')}>
                    Cancel
                  </Button>
                  <Button
                    type='submit'
                    variant='contained'
                    onClick={handleSubmit(onConfirm)}
                    disabled={createMutation?.isLoading}
                  >
                    {createMutation?.isLoading ? 'Loading..' : 'Create'}
                  </Button>
                </Box>
                {canManage && (
                  <Button variant='outlined' onClick={onDraft}>
                    Save as Draft
                  </Button>
                )}
              </Box>
            </form>
          </CardContent>
        </Card>

        <ModalConfirm
          isModalOpen={isModalConfirmOpen}
          toggle={toggleModalConfirm}
          onSubmit={handleSubmit(val => submit(val, false))}
          submit={createMutation?.isLoading}
        />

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
    breadcrumbs,
    canManage,
    createMutation?.isLoading,
    errors.endAt?.type,
    handleSubmit,
    isModalConfirmOpen,
    listBrand?.data,
    listOutlets?.data,
    onConfirm,
    onDraft,
    openModalBrand,
    openModalOutlet,
    register,
    router,
    setValue,
    submit,
    toggleModalBrand,
    toggleModalOutlet,
    watchValue?.brands,
    watchValue.endAt,
    watchValue.kpiType,
    watchValue.maxTargeted,
    watchValue.name,
    watchValue?.outlets,
    watchValue.repeatType,
    watchValue.startAt
  ])

  return renderMain
}

export default AddPage
