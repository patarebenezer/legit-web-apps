// import
import React, { useState, useMemo, useEffect } from 'react'
import { get } from 'lodash'
import { useForm, Controller } from 'react-hook-form'
import { useRouter } from 'next/router'

// Component
import {
  Grid,
  TextField,
  Card,
  CardHeader,
  CardContent,
  Box,
  Autocomplete,
  Breadcrumbs,
  Stack,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

// Custom Hook
import { useGetDetailNonInventoryItem } from 'src/hooks'

//etc
import { NavigateNext } from '@mui/icons-material'
import { IEditFormInput } from 'src/types'
import Link from 'next/link'

interface IProps {
  niiId: string
}
const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/non-inventory-item' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Detail Non-Inventory Item
  </Typography>
]

function DetailSites(props: IProps) {
  const { niiId } = props

  const {
    control,
    setValue,
    formState: { errors }
  } = useForm<IEditFormInput>()
  const router = useRouter()

  // Hooks
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const { data: nonInventoryItemDetail, isSuccess: isSuccessNonInventoryItemDetail } = useGetDetailNonInventoryItem({
    niiId
  })

  /* Side Effects */
  useEffect(() => {
    if (isSuccessNonInventoryItemDetail) {
      setValue('code', nonInventoryItemDetail.code)
      setValue('name', nonInventoryItemDetail.name)
      setValue('productCode', nonInventoryItemDetail.productCode)
      setValue('unitOfMeasureId', nonInventoryItemDetail.unitOfMeasure.name)
      setValue('unitCost', nonInventoryItemDetail.unitCost)
    }
  }, [isSuccessNonInventoryItemDetail, nonInventoryItemDetail, setValue])

  /* Render Functions */

  const Render = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Detail Non-Inventory Item' titleTypographyProps={{ variant: 'h6' }} />

          {/* Input Form */}
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={12} md={4}>
                  <Controller
                    rules={{ required: true }}
                    name='code'
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <>
                        <TextField
                          disabled
                          className='form-control'
                          label='Item Code'
                          placeholder='Enter Item Code'
                          onChange={onChange}
                          value={value ?? ''}
                          fullWidth
                          error={Boolean(errors?.code)}
                          helperText={get(errors, 'name', null) ? 'Item Code is required.' : ''}
                        />
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    rules={{ required: true }}
                    name='name'
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <>
                        <TextField
                          disabled
                          className='form-control'
                          placeholder='Enter Item Name'
                          label='Item Name'
                          onChange={onChange}
                          value={value ?? ''}
                          fullWidth
                          error={Boolean(errors?.name)}
                          helperText={get(errors, 'name', null) ? 'Item Name is required.' : ''}
                        />
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='productCode'
                    rules={{ required: true }}
                    render={({ field: { value, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        disabled
                        options={[]}
                        value={value || ''}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Product Code'
                            placeholder='Enter Product Code'
                            error={Boolean(errors?.productCode)}
                            helperText={errors?.productCode ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name='unitOfMeasureId'
                    rules={{ required: true }}
                    render={({ field: { value, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        disabled
                        options={[]}
                        value={value || ''}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='UOM'
                            placeholder='Enter UOM'
                            error={Boolean(errors?.unitOfMeasureId)}
                            helperText={errors?.unitOfMeasureId ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Controller
                    rules={{ required: true }}
                    name='unitCost'
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <>
                        <TextField
                          disabled
                          type='text'
                          className='form-control'
                          placeholder='Enter unitCost Name'
                          label='Unit Cost'
                          onChange={onChange}
                          value={value ?? ''}
                          fullWidth
                          error={Boolean(errors?.unitCost)}
                          helperText={get(errors, 'unitCost', null) ? 'unitCost Name is required.' : ''}
                        />
                      </>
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
                        router.push('/wms/non-inventory-item')
                        setIsNavigatingBack(true)
                      }}
                    >
                      Cancel
                    </LoadingButton>
                  </Box>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Stack>
    )
  }, [control, isNavigatingBack, errors, router])

  return Render
}

export default DetailSites
