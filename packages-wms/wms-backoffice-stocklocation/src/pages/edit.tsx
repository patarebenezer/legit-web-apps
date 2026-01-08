/* React Imports */
import React, { useState, useCallback, useEffect, useMemo } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Grid, TextField, Breadcrumbs, Stack, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { useGetDetailStockLocation, useUpdateStockLocation } from 'src/hooks'
import Link from 'next/link'
import { LoadingButton } from '@mui/lab'

type IProps = {
  warehouseTypeId: number
}

interface IFormInput {
  warehouseTypeLocation: string
  warehouseTypeName: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-location'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-location'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Stock Location
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Edit Stock Location
  </Typography>
]

const UpdateStockLocation: React.FC<IProps> = props => {
  const { warehouseTypeId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Mutations */
  const { mutate: mutationUpdate, isLoading: loadingUpdate } = useUpdateStockLocation({
    warehouseTypeId: warehouseTypeId
  })

  /* Queries */
  const dataDetail = useGetDetailStockLocation({
    warehouseTypeId: warehouseTypeId
  })
  const { data, isSuccess } = dataDetail

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      warehouseTypeLocation: data?.data?.data?.code || '',
      warehouseTypeName: data?.data?.data?.description || ''
    }
  })

  /* Functions */
  const onSubmit = useCallback(
    (val: IFormInput) => {
      try {
        mutationUpdate(
          {
            warehouseTypeLocation: val.warehouseTypeLocation,
            warehouseTypeName: val.warehouseTypeName,
            warehouseTypeId
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/wms/stock-location`)
                // set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Stock Location Successffully Edited'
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
    [dispatch, mutationUpdate, router, warehouseTypeId]
  )

  /* Effects */
  useEffect(() => {
    if (isSuccess) {
      setValue('warehouseTypeLocation', data?.data?.data?.warehouseTypeLocation)
      setValue('warehouseTypeName', data?.data?.data?.warehouseTypeName)
    }
  }, [data?.data?.data, isSuccess, setValue])

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Edit Stock Location' />
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5} sx={{ mb: 5 }}>
                <Grid item xs={12} md={6}>
                  <TextField
                    size='small'
                    label='Location'
                    id='location'
                    className='form-control'
                    fullWidth
                    {...register('warehouseTypeLocation', {
                      required: 'This is required'
                    })}
                    disabled
                    placeholder='Enter Location'
                    error={Boolean(get(errors, 'warehouseTypeLocation.message', ''))}
                    helperText={get(errors, 'warehouseTypeLocation.message', '')}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    size='small'
                    label='Location Name'
                    id='location-name'
                    className='form-control'
                    fullWidth
                    {...register('warehouseTypeName', {
                      required: 'This is required'
                    })}
                    placeholder='Enter Location Name'
                    error={Boolean(get(errors, 'warehouseTypeName.message', ''))}
                    helperText={get(errors, 'warehouseTypeName.message', '')}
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
                  <LoadingButton loading={loadingUpdate} type='submit' variant='contained'>
                    Submit
                  </LoadingButton>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Stack>
    )
  }, [errors, handleSubmit, loadingUpdate, onSubmit, register, router, isNavigatingBack])

  return isSuccess ? RenderMain : null
}

export default UpdateStockLocation
