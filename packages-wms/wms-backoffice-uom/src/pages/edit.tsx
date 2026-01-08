/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Typography,
  TextField,
  RadioGroup,
  FormHelperText,
  FormControlLabel,
  Radio,
  FormControl,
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
import { useGetDetailUom, useUpdateUom } from 'src/hooks'
import { IPropsUpdateUom } from 'src/types'

type IProps = {
  unitOfMeasureId: string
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
    Edit UOM
  </Typography>
]

const EditUom: React.FC<IProps> = props => {
  const { unitOfMeasureId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isBaseUomState, setIsBaseUomState] = useState<boolean>(false)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsUpdateUom>({
    defaultValues: {
      isBaseUOM: false
    },
    mode: 'all'
  })

  /* Mutations */
  const { mutate: mutationUpdate, isLoading: loadingUpdate } = useUpdateUom({ unitOfMeasureId })

  /* Queries */
  const { data: dataDetailUom, isSuccess: successDetailUom } = useGetDetailUom({
    unitOfMeasureId
  })

  /* Functions */
  const onSubmit = (data: IPropsUpdateUom) => {
    const payload = {
      unitOfMeasureValue: data.unitOfMeasureValue,
      unitOfMeasureName: data.unitOfMeasureName,
      isBaseUOM: isBaseUomState
    }
    mutationUpdate(
      {
        ...payload
      },
      {
        onSuccess(data) {
          if (data) {
            router.push('/wms/uom')
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'UOM Successfully Edited'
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
    if (successDetailUom) {
      setValue('unitOfMeasureName', dataDetailUom?.data?.data.unitOfMeasureName)
      setValue('isBaseUOM', dataDetailUom?.data?.data.isBaseUOM)
      setValue('unitOfMeasureValue', dataDetailUom?.data?.data.unitOfMeasureValue)
      setIsBaseUomState(dataDetailUom?.data?.data.isBaseUOM)
    }
  }, [dataDetailUom, setValue, successDetailUom])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Edit Uom' />
        <CardContent>
          <form>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  disabled
                  label='UOM'
                  fullWidth
                  {...register('unitOfMeasureValue')}
                  id='outlined-search'
                  className='form-control'
                  color='error'
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  label='UOM Name'
                  id='outlined-search'
                  fullWidth
                  className='form-control'
                  placeholder='Enter UOM name'
                  {...register('unitOfMeasureName', {
                    required: 'This is required',
                    maxLength: 32,
                    minLength: 3
                  })}
                  InputLabelProps={{ shrink: true }}
                  error={get(errors, 'unitOfMeasureName.message', '') === '' ? false : true}
                />
                {errors.unitOfMeasureName && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.unitOfMeasureName.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body2'>Can be used as base UOM ?</Typography>
                <FormControl fullWidth>
                  <RadioGroup aria-labelledby='base-uom' name='base-uom' row aria-required value={isBaseUomState}>
                    <FormControlLabel
                      value={true}
                      control={
                        <Radio
                          required
                          onChange={() => {
                            setIsBaseUomState(true)
                          }}
                        />
                      }
                      label='Yes'
                    />
                    <FormControlLabel
                      value={false}
                      control={
                        <Radio
                          required
                          onChange={() => {
                            setIsBaseUomState(false)
                          }}
                        />
                      }
                      label='No'
                    />
                  </RadioGroup>
                </FormControl>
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
                <LoadingButton
                  onClick={handleSubmit(onSubmit)}
                  type='submit'
                  variant='contained'
                  loading={loadingUpdate}
                >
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

export default EditUom
