/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Grid, TextField, Breadcrumbs, Stack, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import { useAddStockLocation } from 'src/hooks'
import { LoadingButton } from '@mui/lab'

type IProps = {
  dynamicRoute: string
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
    Add New Stock Location
  </Typography>
]

const AddStockLocation: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* Mutations */
  const { mutate: mutation, isLoading: loadingSubmit } = useAddStockLocation()

  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      warehouseTypeLocation: '',
      warehouseTypeName: ''
    }
  })

  const onSubmitFormData = useCallback(
    (val: IFormInput) => {
      try {
        mutation(
          {
            warehouseTypeLocation: val.warehouseTypeLocation,
            warehouseTypeName: val.warehouseTypeName
          },
          {
            onSuccess(data) {
              if (data) {
                //set notif success and middleware listen this event
                router.push(`/wms/stock-location`)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Stock Location Successfully Added'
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

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New Stock Location' />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmitFormData)}>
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
                  disabled={loadingSubmit}
                >
                  Cancel
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton loading={loadingSubmit} type='submit' variant='contained'>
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

export default AddStockLocation
