/* React Imports */
import React, { useRef, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  Breadcrumbs,
  Stack,
  InputAdornment
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { LoadingButton } from '@mui/lab'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { useForm, Controller } from 'react-hook-form'
import { useReactToPrint } from 'react-to-print'
import { formatSentence } from 'src/utils'
import { PalletComponentToPrint, StickerComponentToPrint } from 'src/components'
import { useRegisterProductInventory, useGetDetailJobResult, useGetJobResultPrintData } from 'src/hooks'

interface IProps {
  jobScalingId: string
}

interface IFormValues {
  qtyTotal: number
  qtyPackage: number
  productionDate: string
  expiredDate: string
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-result' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Link key='3' href='/wms/job-result' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Job Result</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Job Result Process
  </Typography>
]

const ProcessJobResult: React.FC<IProps> = props => {
  const { jobScalingId } = props

  /* Refs */
  const paletComponentRef = useRef(null)
  const stickerComponentRef = useRef(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)

  /* States */
  const [isOpenDatePicker, setOpenDatePicker] = useState(false)

  /* Hooks */
  const dispatch = useAppDispatch()
  const handlePaletPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => paletComponentRef.current,
    onAfterPrint: () => window.focus()
  })
  const handleStickerPrint = useReactToPrint({
    pageStyle: '@page { size: 9cm 5cm }',
    content: () => stickerComponentRef.current,
    onAfterPrint: () => window.focus()
  })
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IFormValues>({
    defaultValues: {
      qtyTotal: 0,
      productionDate: '',
      expiredDate: ''
    },
    mode: 'all'
  })

  /* Queries */
  const dataDetailJobResult = useGetDetailJobResult({ jobScalingId })
  const { data: detailJobResult, isSuccess: isSuccessFetchDetail, refetch: refetchDetail } = dataDetailJobResult

  const dataPrintJobResult = useGetJobResultPrintData({
    jobResultId: (detailJobResult?.data.isRegisteredToInventory ? detailJobResult.data.jobResultId : '') || ''
  })
  const { data: printJobResult } = dataPrintJobResult

  /* Mutations */
  const addJobResultMutation = useRegisterProductInventory()

  /* Functions */
  const onSubmitJobResult = (data: IFormValues) => {
    const payload = {
      jobResultId: detailJobResult?.data.jobResultId as string,
      productId: detailJobResult?.data.productId as number,
      qtyTotal: data.qtyTotal,
      qtyPackage: Number(data.qtyPackage),
      productionDate: data.productionDate,
      expiredDate: dayjs(data.expiredDate).format('YYYY-MM-DD'),
      dedicatedWarehouseTypeId: detailJobResult?.data.dedicatedWarehouseTypeId as number
    }
    addJobResultMutation.mutate(
      {
        ...payload
      },
      {
        onSuccess(data) {
          if (data) {
            refetchDetail()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Register Product Inventory'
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

  const redirectHome = () => {
    window.onpopstate = () => {
      window.location.assign('/wms/job-result')
    }
  }

  /* Effects */
  useEffect(() => {
    redirectHome()
  })

  useEffect(() => {
    if (isSuccessFetchDetail) {
      const res = detailJobResult.data
      setValue('qtyTotal', res.resultQty || 0)
      setValue('productionDate', dayjs().format('YYYY-MM-DD'))
      setValue(
        'expiredDate',
        dayjs()
          .add(res.shelfLife - 1, 'days')
          .format('YYYY-MM-DD')
      )
      if (res.isRegisteredToInventory) {
        setValue('qtyPackage', res.qtyPackage as number)
        setValue('productionDate', dayjs(res.finishDate).format('YYYY-MM-DD'))
        setValue('expiredDate', dayjs(res.expiredDate).format('YYYY-MM-DD'))
      }
    }
  }, [detailJobResult, isSuccessFetchDetail, setValue])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Job Result Process' />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 7 }}>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>JO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult?.data.jobOrderCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Branch</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult?.data.masterWarehouseName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Expected Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailJobResult ? `${detailJobResult.data.expectedQty} ${detailJobResult.data.uOMConversion}` : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Item Code</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult?.data.productCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Created Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailJobResult ? dayjs(detailJobResult.data.jobOrderDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Result Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailJobResult ? `${detailJobResult.data.resultQty} ${detailJobResult.data.uOMConversion}` : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Item Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult?.data.productName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Finish Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailJobResult ? dayjs(detailJobResult.data.finishDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Yield</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailJobResult ? `${detailJobResult.data.yield} ${detailJobResult.data.baseUOM}` : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>UOM</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult ? `${detailJobResult.data.baseUOM}` : '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}></Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailJobResult
                    ? formatSentence(
                        detailJobResult.data.status === 'READY_TO_COOK' ? 'IN_PROGRESS' : detailJobResult.data.status
                      )
                    : '-'}
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container columnSpacing={6} rowSpacing={6}>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='productionDate'
                rules={{
                  required: true
                }}
                defaultValue=''
                render={({ field: { value, ...rest } }) => (
                  <TextField
                    {...rest}
                    value={value ? dayjs(value).format('DD MMM YYYY') : ''}
                    label='Production Date'
                    disabled
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                name='expiredDate'
                control={control}
                rules={{ required: true, min: dayjs().format('YYYY-MM-DD') }}
                render={({ field: { value, onChange }, formState: { errors } }) => (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      views={['day']}
                      open={isOpenDatePicker}
                      onOpen={() => setOpenDatePicker(true)}
                      onClose={() => setOpenDatePicker(false)}
                      label='Expired Date'
                      value={value ?? ''}
                      onChange={data => onChange(data ? dayjs(new Date(data)).format('YYYY-MM-DD') : data)}
                      inputFormat='DD MMM YYYY'
                      disableMaskedInput
                      disablePast
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          onMouseDown={e => {
                            setOpenDatePicker(true)
                            e.preventDefault()
                          }}
                          fullWidth
                          error={Boolean(get(errors, 'expiredDate', null))}
                          helperText={get(errors, 'expiredDate', null) ? 'This field is required' : ''}
                          onKeyPress={event => {
                            if (!/[]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                        />
                      )}
                    />
                  </LocalizationProvider>
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='qtyTotal'
                render={({ field: { ...rest } }) => (
                  <TextField
                    {...rest}
                    disabled
                    label='Qty Sticker Label'
                    fullWidth
                    error={Boolean(errors?.qtyTotal)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='start'>{detailJobResult?.data.uOMConversion || ''}</InputAdornment>
                      )
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='qtyPackage'
                rules={{
                  required: true,
                  validate: {
                    min: value => Number(value) > 0
                  }
                }}
                render={({ field: { ...rest } }) => (
                  <TextField
                    {...rest}
                    type='text'
                    label='Basket QTY'
                    fullWidth
                    disabled={detailJobResult?.data.isRegisteredToInventory}
                    error={Boolean(errors?.qtyPackage)}
                    helperText={
                      errors?.qtyPackage
                        ? errors?.qtyPackage?.type === 'min'
                          ? 'Value must be greater than zero.'
                          : 'This field is required.'
                        : null
                    }
                    inputProps={{
                      min: 0
                    }}
                    InputLabelProps={{ shrink: true }}
                    onKeyPress={event => {
                      if (!/^[0-9|\.]+$/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                  />
                )}
              />
            </Grid>
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }} columnGap={3}>
            <LoadingButton
              variant='contained'
              loading={addJobResultMutation.isLoading}
              disabled={detailJobResult?.data.isRegisteredToInventory}
              onClick={handleSubmit(onSubmitJobResult)}
            >
              Submit
            </LoadingButton>
            <Divider orientation='vertical' variant='middle' flexItem />
            <Button
              ref={printButtonRef}
              variant='outlined'
              color='secondary'
              disabled={!detailJobResult?.data.isRegisteredToInventory}
              startIcon={<PrintOutlined />}
              onClick={handlePaletPrint}
            >
              Print Basket
            </Button>
            <Button
              variant='outlined'
              color='secondary'
              disabled={!detailJobResult?.data.isRegisteredToInventory}
              startIcon={<PrintOutlined />}
              onClick={handleStickerPrint}
            >
              Print Barcode
            </Button>
          </Box>
        </CardContent>
        <PalletComponentToPrint
          ref={paletComponentRef}
          data={printJobResult?.data}
          jobOrderCode={detailJobResult?.data.jobOrderCode}
        />
        <StickerComponentToPrint ref={stickerComponentRef} data={printJobResult?.data} />
      </Card>
    </Stack>
  )
}

export default ProcessJobResult
