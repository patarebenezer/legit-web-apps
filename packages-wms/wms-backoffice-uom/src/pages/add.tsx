/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  FormHelperText,
  TextField,
  FormControlLabel,
  FormControl,
  RadioGroup,
  Radio,
  Typography,
  Box,
  Breadcrumbs,
  Stack
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { LoadingButton } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import { useAddUom } from 'src/hooks'

interface IFormInput {
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

type IProps = {
  dynamicRoute: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/uom'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/uom'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      UOM
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add New UOM
  </Typography>
]

const AddUom: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      unitOfMeasureName: '',
      unitOfMeasureValue: '',
      isBaseUOM: true
    }
  })

  /* Mutations */
  const { mutate: mutation, isLoading: loadingSubmit } = useAddUom()

  /* Functions */
  const onSubmit = (data: IFormInput) => {
    mutation(
      {
        unitOfMeasureValue: data.unitOfMeasureValue,
        unitOfMeasureName: data.unitOfMeasureName,
        isBaseUOM: data.isBaseUOM.toString() === 'true'
      },
      {
        onSuccess(data) {
          if (data) {
            router.push('/wms/uom')
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'UOM Successfully Added'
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

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New UOM' />
        <CardContent>
          <form>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  label='UOM'
                  id='outlined-search'
                  className='form-control'
                  {...register('unitOfMeasureValue', {
                    required: 'This is required'
                  })}
                  fullWidth
                  placeholder='Enter UOM'
                  error={Boolean(get(errors, 'unitOfMeasureValue.message', ''))}
                  helperText={get(errors, 'unitOfMeasureValue.message', '')}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  label='UOM Name'
                  id='outlined-search'
                  className='form-control'
                  {...register('unitOfMeasureName', {
                    required: 'This is required'
                  })}
                  fullWidth
                  placeholder='Enter UOM Name'
                  helperText={get(errors, 'unitOfMeasureName.message', '')}
                  error={Boolean(get(errors, 'unitOfMeasureName.message', ''))}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body2'>Can be used as base UOM ?</Typography>
                <FormControl fullWidth>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                  >
                    <FormControlLabel
                      value={true}
                      control={
                        <Radio
                          {...register('isBaseUOM', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='Yes'
                    />
                    <FormControlLabel
                      value={false}
                      control={
                        <Radio
                          {...register('isBaseUOM', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='No'
                    />
                  </RadioGroup>
                  {errors.isBaseUOM && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.isBaseUOM.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 3, justifyContent: 'end' }}>
                <LoadingButton
                  size='large'
                  color='secondary'
                  variant='outlined'
                  loading={isNavigatingBack}
                  disabled={loadingSubmit}
                  onClick={() => {
                    router.push('/wms/uom')
                    setIsNavigatingBack(true)
                  }}
                >
                  Cancel
                </LoadingButton>
                <LoadingButton
                  size='large'
                  type='submit'
                  loading={loadingSubmit}
                  variant='contained'
                  onClick={handleSubmit(onSubmit)}
                >
                  Add UOM
                </LoadingButton>
              </Box>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default AddUom
