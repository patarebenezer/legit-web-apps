import { useForm } from 'react-hook-form'
import {
  Card,
  Box,
  Button,
  Breadcrumbs,
  Link,
  Typography,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  FormHelperText,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material'
import { get } from 'lodash'
import { useRouter } from 'next/router'
import { IPayloadMutateAccess } from 'src/types'
import { useAddAccess } from 'src/hooks'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

export default function AddAccess() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { mutate, isLoading } = useAddAccess()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IPayloadMutateAccess>({
    defaultValues: {
      code: '',
      name: ''
    }
  })

  const toAccessPage = () => router.push(`/access`)

  const onSubmit = (val: IPayloadMutateAccess) => {
    mutate(
      { ...val, isActive: val.isActive === 'active' },
      {
        onError() {
          console.log('ERROR')
        },
        onSuccess(data) {
          if (data) {
            toAccessPage()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Add Access'
              })
            )
          }
        }
      }
    )
  }

  return (
    <>
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          User Management
        </Link>
        <Link underline='hover' color='inherit' href='/en/access'>
          Access
        </Link>
        <Typography color='text.primary'>Add Access</Typography>
      </Breadcrumbs>
      <form>
        <Card sx={{ marginTop: 5 }}>
          <CardHeader title='Add Access' />
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Code'
                  fullWidth
                  id='outlined-search'
                  placeholder='Enter Code'
                  {...register('code', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'code.message', '') === '' ? false : true}
                />
                {errors.code && <FormHelperText sx={{ color: 'error.main' }}>{errors.code.message}</FormHelperText>}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Name'
                  fullWidth
                  id='outlined-search'
                  placeholder='Enter Name'
                  {...register('name', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'code.message', '') === '' ? false : true}
                />
                {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body1'>Status</Typography>
                <FormControl fullWidth>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                  >
                    <FormControlLabel
                      value={'active'}
                      control={
                        <Radio
                          size='small'
                          {...register('isActive', {
                            required: 'This is required'
                          })}
                          onChange={() => {
                            setValue('isActive', true)
                          }}
                        />
                      }
                      label='Active'
                    />
                    <FormControlLabel
                      value={'inactive'}
                      control={
                        <Radio
                          size='small'
                          {...register('isActive', {
                            required: 'This is required'
                          })}
                          onChange={() => {
                            setValue('isActive', false)
                          }}
                        />
                      }
                      label='Inactive'
                    />
                  </RadioGroup>
                  {errors?.isActive && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.isActive?.message}</>
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    pl: 5,
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 3
                  }}
                >
                  <Button
                    disabled={isLoading}
                    onClick={handleSubmit(val => onSubmit(val))}
                    size='medium'
                    variant='contained'
                  >
                    Submit
                  </Button>
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    onClick={() => {
                      reset({
                        isActive: false,
                        code: '',
                        name: ''
                      })
                      toAccessPage()
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Box>
            </Grid>
          </CardContent>
        </Card>
      </form>
    </>
  )
}
