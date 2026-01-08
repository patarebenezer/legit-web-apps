/* React Imports */
import React, { useContext, useRef, useState, useEffect } from 'react'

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
  InputAdornment
} from '@mui/material'

/* Icon Imports */
import { PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'
import { formatSentence } from 'src/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useReactToPrint } from 'react-to-print'
import { useForm, Controller } from 'react-hook-form'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { PalletComponentToPrint, StickerComponentToPrint, SubmitConfirmationModal } from 'src/components'
import { useRegisterProductInventory, useGetDetailJobResult, useGetJobResultPrintData } from 'src/hooks'

interface IProps {
  jobScalingId: string
  onClickBtn: () => void
}

interface IFormValues {
  qtyTotal: number
  qtyPackage: number
  productionDate: string
  expiredDate: string
}

const ProcessSecondPage: React.FC<IProps> = props => {
  const { jobScalingId, onClickBtn } = props

  /* Refs */
  const paletComponentRef = useRef(null)
  const stickerComponentRef = useRef(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)

  /* States */
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [_, setOpenDatePicker] = useState(false)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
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
  console.log('printJobResult', printJobResult)

  /* Mutations */
  const addJobResultMutation = useRegisterProductInventory()

  /* Functions */
  const showConfirmationModal = () => {
    setIsSubmitConfirmationModalOpen(true)
  }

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
            setIsSubmitConfirmationModalOpen(false)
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

  /* Variables */
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  return (
    <>
      <Card>
        <CardHeader
          title='Job Result Process'
          action={
            <Button onClick={onClickBtn} variant='contained'>
              Back
            </Button>
          }
        />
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
                      open={false /* isOpenDatePicker */}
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
                    disabled={detailJobResult?.data.isRegisteredToInventory || !canManage}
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
            {canManage ? (
              <>
                <LoadingButton
                  variant='contained'
                  loading={addJobResultMutation.isLoading}
                  disabled={detailJobResult?.data.isRegisteredToInventory}
                  onClick={handleSubmit(showConfirmationModal)}
                >
                  Submit
                </LoadingButton>
                <Divider orientation='vertical' variant='middle' flexItem />
              </>
            ) : null}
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
        <SubmitConfirmationModal
          open={isSubmitConfirmationModalOpen}
          onClose={() => setIsSubmitConfirmationModalOpen(false)}
          isConfirmButtonLoading={addJobResultMutation.isLoading}
          isConfirmButtonDisabled={Boolean(detailJobResult?.data.isRegisteredToInventory)}
          onConfirmButtonClick={handleSubmit(onSubmitJobResult)}
        />
      </Card>
    </>
  )
}

export default ProcessSecondPage
