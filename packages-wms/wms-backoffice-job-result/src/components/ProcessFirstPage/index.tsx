/* React Imports */
import React, { useContext, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  TextField,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  tableCellClasses,
  styled,
  Stack,
  InputAdornment
} from '@mui/material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { numericFormatter } from 'react-number-format'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { Controller, useForm } from 'react-hook-form'
import { formatSentence } from 'src/utils'
import { useAddJobResult, useGetDetailJobResult } from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'

interface IProps {
  jobScalingId: string
  onClickBtn: () => void
}

interface IFormValues {
  resultQty: string
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { thousandSeparator: ',', decimalScale: 3, ...(configs ? configs : {}) })

const ProcessFirstPage: React.FC<IProps> = props => {
  const { jobScalingId, onClickBtn } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isValid }
  } = useForm<IFormValues>({
    defaultValues: {
      resultQty: ''
    },
    mode: 'all'
  })

  /* Queries */
  const dataDetailJobResult = useGetDetailJobResult({ jobScalingId })
  const { data: detailJobResult, isSuccess: isSuccessDetail } = dataDetailJobResult

  /* Mutations */
  const addJobResultMutation = useAddJobResult()

  /* Variables */
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )
  const isCompleted = detailJobResult?.data.status === 'COMPLETED'

  /* Functions */
  const onSubmitJobResult = (data: IFormValues) => {
    addJobResultMutation.mutate(
      {
        jobScalingId: detailJobResult?.data.jobScalingId as string,
        resultQty: Number(data.resultQty).toString()
      },
      {
        onSuccess(data) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Register Job Result'
              })
            )
            onClickBtn()
            // router.push(`/wms/job-result/process-2/${jobScalingId}`)
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  /* Side Effects */
  useEffect(() => {
    if (isSuccessDetail && isCompleted) {
      setValue('resultQty', detailJobResult?.data?.resultQty?.toString() || '')
    }
  }, [detailJobResult?.data?.resultQty, isCompleted, isSuccessDetail, setValue])

  return (
    <Stack spacing={5}>
      <Card>
        <CardHeader
          title='Job Result Process'
          action={
            isCompleted ? (
              <LoadingButton onClick={onClickBtn} variant='contained'>
                Next
              </LoadingButton>
            ) : null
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
                  <Typography color='#4C4E64AD'>UOM Conversion</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult?.data.uOMConversion || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Dedicated Loc</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult?.data.dedicatedWarehouseName || '-'}</Typography>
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
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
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
                  <Typography color='#4C4E64AD'>Item Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailJobResult?.data.productName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>JO Date</Typography>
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
                  <Typography color='#4C4E64AD'>Yield</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailJobResult ? `${detailJobResult.data.yield} ${detailJobResult.data.baseUOM}` : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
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
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='resultQty'
                rules={{
                  required: true,
                  validate: {
                    min: value => Number(value) > 0
                  }
                }}
                defaultValue=''
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    type='text'
                    label='Result Qty'
                    fullWidth
                    disabled={isCompleted || !canManage}
                    error={Boolean(errors?.resultQty)}
                    helperText={
                      errors?.resultQty
                        ? errors?.resultQty?.type === 'min'
                          ? 'Value must be greater than zero.'
                          : 'This field is required.'
                        : null
                    }
                    inputProps={{
                      min: 0
                    }}
                    onChange={e => {
                      let value = e.target.value
                      if (/^0+(?=[0-9])/.test(value)) {
                        value = value.replace(/^0+(?=[0-9])/, '')
                      }
                      onChange(value)
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment sx={{ marginLeft: 3 }} position='start'>
                          {detailJobResult?.data.uOMConversion || ''}
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />
            </Grid>
          </Grid>
          <Typography variant='h6' sx={{ mb: 3 }}>
            Details
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell>Item Code</StyledTableCell>
                  <StyledTableCell>Item Name</StyledTableCell>
                  <StyledTableCell align='center'>Request Qty</StyledTableCell>
                  <StyledTableCell align='center'>Actual Qty</StyledTableCell>
                  <StyledTableCell align='center'>UOM</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {detailJobResult?.data.jobResultPickedProductList.map(product => (
                  <TableRow>
                    <TableCell>{product.productCode}</TableCell>
                    <TableCell>{product.productName}</TableCell>
                    <TableCell align='center'>{format(product.reqQty || 0)}</TableCell>
                    <TableCell align='center'>{format(product.actualQty)}</TableCell>
                    <TableCell align='center'>{product.uOM}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {detailJobResult?.data.jobResultPickedExtraProductList?.length ? (
            <TableContainer component={Paper} sx={{ mt: 5 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Item Code</StyledTableCell>
                    <StyledTableCell>Item Name</StyledTableCell>
                    <StyledTableCell align='center'>Extra Qty</StyledTableCell>
                    <StyledTableCell align='center'>UOM</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {detailJobResult.data.jobResultPickedExtraProductList.map(product => (
                    <TableRow>
                      <TableCell>{product.productCode}</TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell align='center'>{format(product.actualQty)}</TableCell>
                      <TableCell align='center'>{product.uOM}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : null}
          {canManage && !isCompleted ? (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
              <LoadingButton
                variant='contained'
                loading={addJobResultMutation.isLoading}
                disabled={!isValid}
                onClick={handleSubmit(onSubmitJobResult)}
              >
                Continue
              </LoadingButton>
            </Box>
          ) : null}
        </CardContent>
      </Card>
    </Stack>
  )
}

export default ProcessFirstPage
