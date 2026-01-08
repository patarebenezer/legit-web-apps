import { FC, useCallback, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useGenerate } from '../hooks'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  DialogActions,
  DialogContent,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from '@mui/material'
import { useAppDispatch } from 'esbfinance/src/hooks/useStore'
import moment from 'moment'
import NProgress from 'nprogress'
import * as utils from '@esbfinance/utils'
import * as Utils from '@backoffice/utils'

interface IFormInput {
  aggregator: string
  dateFrom: string
  dateTo: string
  settlementDate: string
}

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutation = useGenerate()
  const dispatch = useAppDispatch()

  const [productTable, setProductTable] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      aggregator: '',
      dateFrom: '',
      dateTo: '',
      settlementDate: ''
    }
  })

  const onSubmit = useCallback(
    (val: IFormInput) => {
      try {
        NProgress.start()
        mutation.mutate(
          {
            settlement_Date: `${val.settlementDate}T00:00:00.653Z`,
            trans_DateFrom: `${val.dateFrom}T00:00:05.653Z`,
            trans_DateTo: `${val.dateTo}T23:59:05.653Z`,
            aggregatorType: Number(val.aggregator)
          },
          {
            onSuccess(data) {
              if (data) {
                NProgress.done()
                setProductTable(data?.data?.result)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Generate Template'
                  })
                )
              }
            },
            onError(err) {
              NProgress.done()
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        NProgress.done()
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, reset, router]
  )

  const exportExcel = () => {
    const dataField = watch()

    // Format penamaan file di page generate
    // ESB_Settlement_[Aggregator][Sales Date ddMMyyyy-ddMMyyyy][timestamp].xlsx
    // contoh: ESB_Settlement_OVO_04102022-04102022_timestamp.xlsx

    if (
      dataField?.settlementDate !== '' &&
      dataField?.dateFrom !== '' &&
      dataField?.dateTo !== '' &&
      dataField?.aggregator !== ''
    ) {
      const startDate = moment(dataField?.dateFrom).format('DDMMYYYY')
      const endtDate = moment(dataField?.dateTo).format('DDMMYYYY')
      const aggregatorName =
        Number(dataField?.aggregator) === 1 ? 'OVO' : Number(dataField?.aggregator) === 2 ? 'GOPAY' : 'SHOPEEFOOD'
      const fileName = `ESB_Settlement_${aggregatorName}_${startDate}-${endtDate}_${new Date().getTime()}.xlsx`
      NProgress.start()
      const params = {
        settlement_Date: `${dataField?.settlementDate}T00:00:00.653Z`,
        trans_DateFrom: `${dataField?.dateFrom}T00:00:05.653Z`,
        trans_DateTo: `${dataField?.dateTo}T23:59:05.653Z`,
        aggregatorType: Number(dataField?.aggregator)
      }
      utils.HttpClient.get(`/api/settlement/downloadgenerateresult`, { params, responseType: 'blob' })
        .then(response => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          NProgress.done()
        })
        .catch(err => {
          NProgress.done()
          console.log('error>>generateExcel', err)
        })
    }
  }

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Generate Template' titleTypographyProps={{ variant: 'h6' }} />
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <InputLabel id='demo-simple-select-label'>Select Aggregator</InputLabel>
                      <Select
                        labelId='select-label'
                        id='simple-select'
                        defaultValue={''}
                        label='Select Aggregator'
                        fullWidth
                        {...register('aggregator', {
                          required: 'This is required.'
                        })}
                      >
                        <MenuItem value={1}>OVO</MenuItem>
                        <MenuItem value={2}>GOPAY</MenuItem>
                        <MenuItem value={3}>SHOPEEFOOD</MenuItem>
                      </Select>
                      {errors.aggregator && (
                        <FormHelperText sx={{ color: 'error.main', mb: 5 }}>{errors.aggregator.message}</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sx={{ mt: 5 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={3}>
                        <TextField
                          id='date'
                          label='Settlement Date'
                          type='date'
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('settlementDate', {
                            required: 'This is required.'
                          })}
                        />
                        {errors.settlementDate && (
                          <FormHelperText sx={{ color: 'error.main', mb: 0, px: 2 }}>
                            {errors.settlementDate.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={3}>
                        <TextField
                          id='date'
                          label='Sales Date From'
                          type='date'
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('dateFrom', {
                            required: 'This is required.'
                          })}
                        />
                        {errors.dateFrom && (
                          <FormHelperText sx={{ color: 'error.main', mb: 0, px: 2 }}>
                            {errors.dateFrom.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={3}>
                        <TextField
                          id='date'
                          label='Sales Date To'
                          type='date'
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('dateTo', {
                            required: 'This is required.'
                          })}
                        />
                        {errors.dateTo && (
                          <FormHelperText sx={{ color: 'error.main', mb: 0, px: 2 }}>
                            {errors.dateTo.message}
                          </FormHelperText>
                        )}
                      </Grid>
                    </Grid>
                  </Grid>
                  <DialogActions sx={{ pt: 5, display: 'flex', justifyContent: 'center' }}>
                    <Box className='demo-space-x'>
                      <Button type='submit' size='large' variant='contained'>
                        Generate
                      </Button>
                      <Button
                        size='large'
                        type='button'
                        variant='contained'
                        color='error'
                        onClick={() => {
                          exportExcel()
                        }}
                      >
                        Export Excel
                      </Button>
                    </Box>
                  </DialogActions>
                </DialogContent>
              </Grid>
            </form>
          </CardContent>
        </Card>
        {productTable.length > 0 && (
          <Card sx={{ mt: 5 }}>
            <CardHeader title='Results Generate Template' titleTypographyProps={{ variant: 'h6' }} />
            <CardContent>
              <TableContainer sx={{ maxHeight: 500 }}>
                <Table size='small' stickyHeader aria-label='sticky table'>
                  <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
                    <TableRow>
                      {[
                        'Sequence',
                        'Shift ID',
                        'Payment Account',
                        'Settlement Date',
                        'Sales Date',
                        'Payment Method',
                        'Branch Name',
                        'Payment Amount',
                        'MDR %',
                        'MDR Estimate',
                        'MDR Real',
                        'MDR Account',
                        'Adjustment No',
                        'Adjustment Amount',
                        'Adjustment Account',
                        'Adjustment Notes',
                        'Settled Amount',
                        'Income Account',
                        'Merge'
                      ].map((row, index) => (
                        <TableCell key={index} sx={{ whiteSpace: 'nowrap' }}>
                          {row}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {productTable.map((row: any, index: number) => {
                      return (
                        <TableRow
                          key={index}
                          sx={{
                            '&:nth-of-type(odd)': { backgroundColor: '#ebebf4' },
                            '&:last-of-type td, &:last-of-type th': { border: 0 },
                            whiteSpace: 'nowrap'
                          }}
                        >
                          <TableCell>{row.sequence}</TableCell>
                          <TableCell>{row.shiftID}</TableCell>
                          <TableCell>{row.paymentAccount}</TableCell>
                          <TableCell>{moment(row.settlementDate).format('DD-MM-YYYY')}</TableCell>
                          <TableCell>{moment(row.salesDate).format('DD-MM-YYYY')}</TableCell>
                          <TableCell>{row.paymentMethod}</TableCell>
                          <TableCell>{row.branchName}</TableCell>
                          <TableCell>{row.paymentAmount}</TableCell>
                          <TableCell>{row.mdr}</TableCell>
                          <TableCell>{row.mdrEstimate}</TableCell>
                          <TableCell>{row.mdrReal}</TableCell>
                          <TableCell>{row.mdrAccount}</TableCell>
                          <TableCell>{row.adjustmentNo}</TableCell>
                          <TableCell>{row.adjustmentAmount}</TableCell>
                          <TableCell>{row.adjustmentAccount}</TableCell>
                          <TableCell>{row.adjustmentNotes}</TableCell>
                          <TableCell>{row.settledAmount}</TableCell>
                          <TableCell>{row.incomeAccount}</TableCell>
                          <TableCell>{row.merge}</TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        )}
      </>
    )
  }, [handleSubmit, reset, errors, productTable, exportExcel])

  return RenderMain
}

export default MainPage
