// import
import React, { useState, useMemo, useCallback } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useRouter } from 'next/router'

// Component
import { Grid, TextField, Card, CardHeader, CardContent, Box } from '@mui/material'
import { LoadingButton } from '@mui/lab'

// Custom Hook
import { usePostAddSite } from 'src/hooks'

//etc
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IFormInput } from 'src/types'

function AddSites() {
  const {
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<IFormInput>()
  const router = useRouter()
  const dispatch = useAppDispatch()

  // Hooks
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const { mutate: mutation, isLoading: loadingSubmit } = usePostAddSite()

  const onSubmit = useCallback(
    (data: IFormInput) => {
      mutation(
        {
          sitesCode: data.sitesCode,
          sitesName: data.sitesName
        },
        {
          onSuccess(data) {
            if (data) {
              router.push(`/wms/sites`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Sites Successfully Added'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    },
    [dispatch, mutation, router]
  )

  const Render = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Add New Sites' titleTypographyProps={{ variant: 'h6' }} />
          {/* Input Form */}
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <Grid item md={6}>
                  <Controller
                    control={control}
                    name='sitesCode'
                    defaultValue=''
                    rules={{ required: 'This is required' }}
                    render={({ field: { onChange, ...rest } }) => (
                      <TextField
                        {...rest}
                        size='small'
                        label='Sites Code'
                        placeholder='Enter Sites Code'
                        fullWidth
                        onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                        error={Boolean(errors.sitesCode)}
                        helperText={errors.sitesCode ? errors.sitesCode.message : ''}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Controller
                    control={control}
                    name='sitesName'
                    defaultValue=''
                    rules={{ required: 'This is required' }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        size='small'
                        placeholder='Enter Sites Name'
                        label='Sites Name'
                        fullWidth
                        error={Boolean(errors.sitesName)}
                        helperText={errors.sitesName ? errors.sitesName.message : ''}
                      />
                    )}
                  />
                </Grid>

                {/* Button Submit and Cancel */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 3, justifyContent: 'end' }}>
                    <LoadingButton
                      size='large'
                      color='secondary'
                      variant='outlined'
                      loading={isNavigatingBack}
                      onClick={() => {
                        router.push('/wms/sites')
                        setIsNavigatingBack(true)
                      }}
                      disabled={loadingSubmit}
                    >
                      Cancel
                    </LoadingButton>
                    <LoadingButton size='large' type='submit' variant='contained'>
                      Submit
                    </LoadingButton>
                  </Box>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [handleSubmit, onSubmit, errors, control, loadingSubmit, router, isNavigatingBack])

  return Render
}

export default AddSites
