/* React Imports */
import React, { FC, useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Typography,
  Breadcrumbs,
  Stack,
  CardContent,
  Grid,
  Box,
  TextField,
  InputAdornment,
  FormHelperText,
  CardActions
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import get from 'lodash/get'
import dayjs from 'dayjs'

/* Custom Imports */
import { useGetDetail, useGetImageUrl } from 'src/hooks'
import { IForm } from 'src/types'
import { Webcam } from 'src/components'
import { srcToFile } from 'src/utils'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/petty-cash'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Petty Cash Fund
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Petty Cash Fund
  </Typography>
]

type IPropsAdd = {
  pettyCashId: string
}

const DetailPettyCash: FC<IPropsAdd> = props => {
  /** Params */
  const { pettyCashId } = props

  /** Hooks */
  const router = useRouter()

  /** States */
  const [isNavigateBack, setIsNavigateBack] = useState<boolean>(false)

  /** Queries */
  const dataDetail = useGetDetail({ pettyCashId })
  const { data: resDetail, isSuccess: isSuccessFetchDetail } = dataDetail

  /** Mutations */
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /** Stores */
  const {
    control,
    formState: { errors },
    getValues,
    setValue,
    register
  } = useForm<IForm>({
    defaultValues: {
      reason: null,
      description: '',
      documents: []
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'documents',
    rules: { required: true, minLength: 1 }
  })

  /** Sided Effects */
  useEffect(() => {
    if (isSuccessFetchDetail) {
      setValue('description', resDetail?.description || '')
      ;(async () => {
        const result = await Promise.all(
          resDetail.documents.map(async el => {
            const imageResponse = await getImageUrl(el.documentUrl)
            if (!imageResponse) return Promise.reject('Error Getting Files')
            return {
              src: imageResponse?.data.data.link,
              file: null
            }
          })
        )
        setValue('documents', result || [])
      })()
    }
  }, [getImageUrl, isSuccessFetchDetail, resDetail?.description, resDetail?.documents, setValue])

  /** Functions */
  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `PETTY-CASH_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj })
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Detail Petty Cash Fund'
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        />
        <CardContent
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        >
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>PC Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{resDetail?.code}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='175px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Management Center</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{`${resDetail?.managementCode || ''} - ${resDetail?.managementName || ''}`}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{`${resDetail?.warehouseCode || ''} - ${resDetail?.warehouseName || ''}`}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box width='175px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {resDetail?.createdAt ? dayjs(resDetail?.createdAt).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box display='flex' gap={2}>
                <Box width='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Brand</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{`${resDetail?.brandCode || ''} - ${resDetail?.brandName || ''} `}</Typography>
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={2} sx={{ my: 7 }}>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='reason'
                defaultValue={null}
                rules={{ required: true }}
                render={fields => (
                  <TextField
                    {...fields}
                    InputLabelProps={{ shrink: true }}
                    label='Reason'
                    disabled
                    fullWidth
                    value={resDetail?.reason}
                    error={Boolean(get(errors, 'reason', null))}
                    helperText={Boolean(get(errors, 'reason', null)) ? 'Reason Is Required' : ''}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <NumericFormat
                label='Amount'
                fullWidth
                className='form-control'
                customInput={TextField}
                thousandSeparator='.'
                decimalSeparator=','
                InputProps={{
                  startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                }}
                value={resDetail?.amount}
                onValueChange={(val: any) => setValue('amount', val.floatValue)}
                placeholder='Enter Amount'
                {...register('amount', {
                  required: 'This is required'
                })}
                disabled
                error={get(errors, 'amount.message', '') === '' ? false : true}
              />
              {errors.amount && <FormHelperText sx={{ color: 'error.main' }}>{errors.amount.message}</FormHelperText>}
            </Grid>
            <Grid item xs={12} md={12}>
              <Controller
                name='description'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <>
                    <TextField
                      id='outlined-basic'
                      label='Description'
                      variant='outlined'
                      fullWidth
                      disabled
                      value={value ?? ''}
                      inputProps={{ maxLength: 120 }}
                      onChange={onChange}
                      error={Boolean(get(errors, 'description', null))}
                      helperText={get(errors, 'description', null) ? 'Description is required.' : ''}
                    />
                    <Typography align='right' marginTop={1}>
                      {getValues('description').length} / 120
                    </Typography>
                  </>
                )}
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <Webcam
                disabled
                imageSrcs={fields.map(field => field.src)}
                onCapture={handlePhotoCapture}
                onDelete={idx => remove(idx)}
                multiple={false}
              />
              {errors.documents ? (
                <Typography fontSize='small' color='error'>
                  Please upload an image
                </Typography>
              ) : null}
            </Grid>
          </Grid>
        </CardContent>
        <CardActions>
          <LoadingButton
            size='large'
            variant='contained'
            loading={isNavigateBack}
            onClick={() => {
              setIsNavigateBack(true)
              router.back()
            }}
          >
            Back
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default DetailPettyCash
