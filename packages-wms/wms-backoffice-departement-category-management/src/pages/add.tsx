/* React Imports */
import React, { useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Breadcrumbs,
  Stack,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  CardActions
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
import { IPropsAddEditDepartement } from 'src/types'
import useAddDepartement from 'src/hooks/useAddDepartement'

type IProps = {
  dynamicRoute: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/departement-category-management'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/departement-category-management'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Department Category Management
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add New Department Category
  </Typography>
]

const AddDepartementCategoryManagement: React.FC<IProps> = props => {
  /* PARAMS */
  const { dynamicRoute } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [status, setStatus] = useState<boolean>(true)

  /* Mutations */
  const { mutate: mutation, isLoading: loadingSubmit } = useAddDepartement()

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<IPropsAddEditDepartement>({
    defaultValues: {
      name: '',
      code: '',
      description: ''
    }
  })

  /* Functions */

  const onSubmit = (data: IPropsAddEditDepartement) => {
    mutation(
      {
        ...data,
        status: status
      },
      {
        onSuccess(data) {
          if (data) {
            router.push(`/wms/departement-category-management`)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Departement Category Successfully Added'
              })
            )
          }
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
        <CardHeader
          title='Add New Departement Category'
          sx={{ borderBottom: 1, borderColor: 'rgba(76, 78, 100, 0.12)', marginBottom: 6 }}
        />
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent>
            <Typography sx={{ fontWeight: '600', marginBottom: 4 }}>Department Category</Typography>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='name'
                  rules={{
                    required: true
                  }}
                  defaultValue=''
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      size='small'
                      label='Category Name'
                      placeholder='Enter Category Name'
                      error={Boolean(errors?.name)}
                      helperText={errors?.name ? 'This is required' : ''}
                      onChange={e => {
                        const value = e.target.value
                        onChange(value)
                      }}
                      fullWidth
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='code'
                  rules={{
                    required: true
                  }}
                  defaultValue=''
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      size='small'
                      label='Department Category Code'
                      placeholder='Enter Departement Category Code'
                      error={Boolean(errors?.code)}
                      helperText={errors?.code ? 'This is required' : ''}
                      onChange={e => {
                        const value = e.target.value
                        onChange(value)
                      }}
                      fullWidth
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <Controller
                  control={control}
                  name='description'
                  defaultValue=''
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      size='small'
                      label='Description'
                      placeholder='Enter Description'
                      error={Boolean(errors?.description)}
                      helperText={errors?.description ? 'This is required' : ''}
                      onChange={e => {
                        const value = e.target.value
                        onChange(value)
                      }}
                      fullWidth
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sx={{ mt: 3 }}>
                <Typography variant='body2'>Status</Typography>
                <FormControl fullWidth sx={{ mb: 5 }}>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                  >
                    <FormControlLabel
                      value={true}
                      control={
                        <Radio
                          onChange={() => {
                            setStatus(true)
                          }}
                        />
                      }
                      label='Active'
                      checked={status === true}
                    />
                    <FormControlLabel
                      value={false}
                      control={
                        <Radio
                          onChange={() => {
                            setStatus(false)
                          }}
                        />
                      }
                      label='In-Active'
                      checked={status === false}
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
          <CardActions sx={{ borderTop: 1, borderColor: 'rgba(76, 78, 100, 0.12)', padding: '16px !important' }}>
            <Grid display='flex' justifyContent='space-between' gap={3} width={'100%'}>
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
                  Back
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton type='submit' variant='contained' loading={loadingSubmit}>
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          </CardActions>
        </form>
      </Card>
    </Stack>
  )
}

export default AddDepartementCategoryManagement
