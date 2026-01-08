import React, { useCallback, useCallback, useEffect, useMemo, useState } from 'react'
import {
  Dialog,
  DialogContent,
  Box,
  Grid,
  Typography,
  Button,
  FormControl,
  Autocomplete,
  TextField
} from '@mui/material'
// import { useAppDispatch } from 'odoo/src/hooks/useStore'
import { CloseOutlined } from '@mui/icons-material'
import MaterialReactTable from 'material-react-table'
import columns from './columns'
import { CoreUtilsNumbro } from '@odoo/utils'
import { LoadingButton } from '@mui/lab'
import { Sync } from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import moment from 'moment'
import { useGetJournal } from 'src/hooks'
import { dataResponse, dataResponseJournal, bodyDataPayment } from 'src/types'
import column from './column'

interface IProps {
  openModal: boolean
  toggle: (_event?: any, _reason?: any) => void
  dataPayment: any
  urlPayment: any[]
  isCreatePaymentComplete: boolean
  isCreatePayment?: boolean
  setFormData: (_val: any) => void
}

interface IForm {
  journalBank: number
  amount: number
  date: string
}

export function ModalPayment(props: IProps) {
  const { openModal, toggle, dataPayment, isCreatePayment, setFormData, urlPayment, isCreatePaymentComplete } = props

  const totalData = dataPayment
    ? dataPayment?.reduce((accumulator: any, currentValue: any) => {
        return accumulator + currentValue.subtotal_price
      }, 0)
    : 0

  const { data: dataDdlJournal } = useGetJournal({})
  const [data, setData] = useState<any>([])

  const {
    handleSubmit,
    setValue,
    register,
    formState: { errors }
  } = useForm<IForm>({
    defaultValues: {
      journalBank: 0,
      amount: 0,
      date: moment().format('YYYY-MM-DD')
    }
  })

  useEffect(() => {
    if (dataPayment.length === 1) {
      setValue('amount', dataPayment[0].subtotal_price)
    }
    const data = dataPayment.map((value: any) => {
      return {
        ref: value.voucher_no ? value.voucher_no : ''
      }
    })
    setData(data)
  }, [dataPayment, dataPayment.length, setValue])

  const renderButton = useCallback(() => {
    return isCreatePayment ? (
      <LoadingButton fullWidth loading loadingPosition='start' variant='contained' startIcon={<Sync />} size='small'>
        Submit
      </LoadingButton>
    ) : (
      <Button
        fullWidth
        type='submit'
        variant='contained'
        color='inherit'
        sx={{
          backgroundColor: '#b95b8c',
          color: '#fff',
          ':hover': { backgroundColor: '#a02866' }
        }}
        size='small'
      >
        Submit
      </Button>
    )
  }, [isCreatePayment])

  const handleRef = useCallback(
    (index: number, val: string) => {
      setData(
        data.toSpliced(index, 1, {
          ref: val
        })
      )
    },
    [data]
  )

  const handleSubmitted = useCallback(
    (datas: IForm) => {
      const payload: bodyDataPayment = {
        data: dataPayment.map((value: dataResponse, index: number) => {
          return {
            uuid: value.uuid_row,
            ref: data[index].ref,
            amount: dataPayment.length === 1 ? datas.amount : value.subtotal_price,
            journalIdBank: datas.journalBank,
            paymentDate: datas.date
          }
        })
      }
      setFormData(payload)
    },
    [data, dataPayment, setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='sm'>
          <DialogContent>
            {isCreatePaymentComplete && !isCreatePayment ? (
              <Grid container>
                <Grid item xs={12}>
                  <Box display={'flex'} justifyContent={'flex-end'}>
                    <CloseOutlined onClick={toggle} sx={{ cursor: 'pointer' }} />
                  </Box>
                </Grid>
                <Grid item xs={12} display={'flex'} justifyContent={'center'} alignItems={'center'} marginBottom={5}>
                  <Typography
                    variant='body1'
                    textAlign={'center'}
                    fontSize={20}
                    sx={{ color: 'green' }}
                    fontWeight={600}
                  >
                    Create Payment Successfully
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <MaterialReactTable
                    columns={column()}
                    data={urlPayment ?? []} //data is undefined on first render
                    initialState={{ density: 'compact' }}
                    manualPagination
                    enableColumnFilters={false}
                    enableSorting={false}
                    enableGlobalFilter={false}
                    enableHiding={false}
                    enableDensityToggle={false}
                    enableFullScreenToggle={false}
                    muiTableBodyRowProps={() => ({
                      sx: {
                        backgroundColor: '#FFFFFF'
                      }
                    })}
                    muiTableHeadRowProps={() => ({
                      sx: {
                        backgroundColor: '#F5F5F7'
                      }
                    })}
                    positionToolbarAlertBanner='bottom'
                    muiTableContainerProps={{ sx: { maxHeight: '200px' } }}
                    muiTableBodyCellProps={{ size: 'small' }}
                    muiTopToolbarProps={{ sx: { display: 'none' } }}
                    muiBottomToolbarProps={{ sx: { display: 'none' } }}
                  />
                </Grid>
              </Grid>
            ) : (
              <form onSubmit={handleSubmit(handleSubmitted)}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Box display={'flex'} justifyContent={'flex-end'}>
                      <CloseOutlined onClick={toggle} sx={{ cursor: 'pointer' }} />
                    </Box>
                  </Grid>
                  <Grid item xs={2.5} display={'flex'} alignItems={'center'}>
                    <Typography>Bank Journal</Typography>
                  </Grid>
                  <Grid item xs={0.5} display={'flex'} alignItems={'center'}>
                    <Typography>:</Typography>
                  </Grid>
                  <Grid item xs={8} display={'flex'} alignItems={'center'}>
                    <FormControl variant='standard' fullWidth>
                      <Autocomplete
                        ListboxProps={{ style: { maxHeight: '10rem' } }}
                        getOptionLabel={option => option.label}
                        size='small'
                        isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
                        options={
                          dataDdlJournal && dataPayment.length
                            ? dataDdlJournal?.data
                                .filter(
                                  (value: dataResponseJournal) =>
                                    [dataPayment[0].id_odoo_company].includes(value.company_id) && value.type === 'bank'
                                )
                                .map((value: dataResponseJournal) => {
                                  return {
                                    value: value.id_odoo_account_journal,
                                    label: `${value.name}`
                                  }
                                })
                            : []
                        }
                        onChange={(_: any, value: any) => {
                          setValue('journalBank', value.value)
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            placeholder='Bank Journal'
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#b95b8c'
                                }
                              }
                            }}
                            required
                            error={get(errors, 'journalBank.message', '') === '' ? false : true}
                            helperText={get(errors, 'journalBank.message', undefined)}
                            InputLabelProps={{ color: 'secondary' }}
                            className='form-control'
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={2.5} display={'flex'} alignItems={'center'}>
                    <Typography>Date</Typography>
                  </Grid>
                  <Grid item xs={0.5} display={'flex'} alignItems={'center'}>
                    <Typography>:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                      <TextField
                        id='date'
                        type='date'
                        size='small'
                        fullWidth
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '&.Mui-focused fieldset': {
                              borderColor: '#b95b8c'
                            }
                          }
                        }}
                        InputLabelProps={{ color: 'secondary' }}
                        {...register('date', {
                          required: 'this is required'
                        })}
                        error={get(errors, 'date.message', '') === '' ? false : true}
                        helperText={get(errors, 'date.message', undefined)}
                        className='form-control'
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <MaterialReactTable
                      columns={columns((index, val) => handleRef(index, val))}
                      data={dataPayment ?? []} //data is undefined on first render
                      initialState={{ density: 'compact' }}
                      manualPagination
                      enableColumnFilters={false}
                      enableSorting={false}
                      enableGlobalFilter={false}
                      enableHiding={false}
                      enableDensityToggle={false}
                      enableFullScreenToggle={false}
                      muiTableBodyRowProps={() => ({
                        sx: {
                          backgroundColor: '#FFFFFF'
                        }
                      })}
                      muiTableHeadRowProps={() => ({
                        sx: {
                          backgroundColor: '#F5F5F7'
                        }
                      })}
                      positionToolbarAlertBanner='bottom'
                      muiTableContainerProps={{ sx: { maxHeight: '220px' } }}
                      muiTableBodyCellProps={{ size: 'small' }}
                      muiTopToolbarProps={{ sx: { display: 'none' } }}
                      muiBottomToolbarProps={{ sx: { display: 'none' } }}
                    />
                  </Grid>
                  <Grid item xs={9} sx={{ mt: 2 }} display={'flex'} justifyContent={'flex-end'}>
                    <Typography variant='body1' fontWeight={800} fontSize={16} sx={{ mr: 5 }}>
                      Total Bill:
                    </Typography>
                  </Grid>
                  <Grid item xs={3} sx={{ mt: 2 }} display={'flex'} alignItems={'center'} justifyContent={'flex-end'}>
                    <Typography variant='body1' fontWeight={500} fontSize={16}>
                      {dataPayment ? dataPayment.length : 0}
                    </Typography>
                  </Grid>
                  <Grid item xs={9} display={'flex'} alignItems={'center'} justifyContent={'flex-end'}>
                    <Typography variant='body1' fontWeight={800} fontSize={16} sx={{ mr: 5 }}>
                      Total:
                    </Typography>
                  </Grid>
                  <Grid item xs={3} display={'flex'} alignItems={'center'} justifyContent={'flex-end'}>
                    {dataPayment.length > 1 ? (
                      <Typography variant='body1' fontWeight={500} fontSize={16}>
                        {CoreUtilsNumbro.default.formatCurrency(Number(totalData).toFixed(2))}
                      </Typography>
                    ) : (
                      <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                        <TextField
                          id='amount'
                          type='number'
                          size='small'
                          fullWidth
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              '&.Mui-focused fieldset': {
                                borderColor: '#b95b8c'
                              }
                            }
                          }}
                          InputLabelProps={{ color: 'secondary' }}
                          {...register('amount')}
                          className='form-control'
                        />
                      </FormControl>
                    )}
                  </Grid>
                  <Grid item xs={12}>
                    {renderButton()}
                  </Grid>
                </Grid>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </>
    )
  }, [
    dataDdlJournal,
    dataPayment,
    errors,
    handleRef,
    handleSubmit,
    handleSubmitted,
    isCreatePayment,
    isCreatePaymentComplete,
    openModal,
    register,
    renderButton,
    setValue,
    toggle,
    totalData,
    urlPayment
  ])

  return renderMain
}

export default ModalPayment
