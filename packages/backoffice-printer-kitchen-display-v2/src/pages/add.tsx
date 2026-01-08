import React, { useMemo, useCallback, useState, useEffect } from 'react'
import {
  Button,
  Grid,
  TextField,
  Card,
  CardHeader,
  Box,
  CardContent,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Breadcrumbs
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import {
  useAddPrinter,
  useGetListOutlet,
  useGetListPrinter,
  useGetListPrinterConnection,
  useGetListPrinterMode,
  useGetListPrinterType
} from '../hooks'
import { NumericFormat } from 'react-number-format'
import * as Utils from '@backoffice/utils'
import Autocomplete from '@mui/material/Autocomplete'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { ModalKeepEditing } from 'src/components'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'

interface IPropsEnum {
  id: number
  value: string
}

interface IPropListOutlet {
  outletId: number
  outletName: string
}

interface IFormInput {
  outlet: IPropListOutlet
  stationName: IPropsEnum
  sharedName: string
  printerType: IPropsEnum
  printerMode: IPropsEnum
  printerConnection: IPropsEnum
  activeAutoCut: boolean
  printerPort: number
  charPerLine: number
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Link passHref href='/printer-kitchen-display-v2' color='error'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      List Printer & Kitchen Display
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add List Printer & Kitchen Display
  </Typography>
]

export function AddPrinterKitchenDisplay() {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const mutation = useAddPrinter()
  const { data: listOutlet } = useGetListOutlet()
  const { data: listPrinter } = useGetListPrinter()
  const { data: listPrinterConnection } = useGetListPrinterConnection()
  const { data: listPrinterMode } = useGetListPrinterMode()
  const { data: listPrinterType } = useGetListPrinterType()

  const [isSubmit, setIsSubmit] = useState<boolean>(false)
  const [activeAutoCut, setActiveAutoCut] = useState<boolean>()
  const [openModalKeepEditing, setOpenModalKeepEditing] = useState<boolean>(false)

  const { handleSubmit, setValue, watch, reset } = useForm<IFormInput>({})

  const watchState = watch()

  const toggleModalKeepEditing = useCallback(() => {
    setOpenModalKeepEditing(!openModalKeepEditing)
  }, [openModalKeepEditing])

  const leavePage = useCallback(() => {
    reset()
    router.push(`/printer-kitchen-display-v2`)
  }, [reset, router])

  const onSubmit = useCallback(
    (val: IFormInput) => {
      if (isSubmit) {
        try {
          mutation.mutate(
            {
              outletId: val.outlet.outletId,
              printerId: val.stationName.id,
              sharedName: val.sharedName,
              printerTypeId: val.printerType.id,
              printerModeId: val.printerMode.id,
              printerConnectionId: val.printerConnection.id,
              isAutoCut: activeAutoCut ?? false,
              printerPort: val.printerPort,
              charPerLine: val.charPerLine
            },
            {
              onSuccess(data) {
                if (data?.status === 200) {
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add Printer & Kitchen Display'
                    })
                  )
                  reset()
                  router.push(`/printer-kitchen-display-v2`)
                }
              },
              onError(err) {
                console.log('err>>response>>submit', err)
              }
            }
          )
          setIsSubmit(false)
        } catch (error) {
          console.log('err>>response>>submit', error)
        }
      }
    },
    [isSubmit, mutation, activeAutoCut, dispatch, reset, router]
  )

  useEffect(() => {
    setIsSubmit(false)
  }, [watchState])

  const renderOptionsOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.outletId}>
        {option.outletName}
      </li>
    )
  }

  const renderOptionsEnum = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.value}
      </li>
    )
  }

  const RenderForm1 = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader title='Add Printer & Kitchen Display' titleTypographyProps={{ variant: 'h6' }} />
            <ModalKeepEditing openModal={openModalKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={listOutlet?.data?.data || []}
                    renderOption={renderOptionsOutlet}
                    getOptionLabel={(options: any) => options.outletName}
                    isOptionEqualToValue={(option, value) => option.outletId === value.outletId}
                    value={watchState?.outlet || null}
                    onChange={(_, values) => values && setValue('outlet', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Outlet'
                        placeholder='Choose Outlet'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={listPrinter?.data?.data || []}
                    renderOption={renderOptionsEnum}
                    getOptionLabel={(options: IPropsEnum) => options.value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.stationName || null}
                    onChange={(_, values) => values && setValue('stationName', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Station Name'
                        placeholder='Choose Station Name'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    className='form-control'
                    label='Shared Name'
                    placeholder='Enter Shared Name'
                    color='primary'
                    fullWidth
                    required
                    value={watchState?.sharedName || ''}
                    onChange={e => setValue('sharedName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={listPrinterType?.data?.data || []}
                    renderOption={renderOptionsEnum}
                    getOptionLabel={(options: IPropsEnum) => options.value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.printerType || null}
                    onChange={(_, values) => values && setValue('printerType', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Printer Type'
                        placeholder='Choose Printer Type'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={listPrinterMode?.data?.data || []}
                    renderOption={renderOptionsEnum}
                    getOptionLabel={(options: IPropsEnum) => options.value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.printerMode || null}
                    onChange={(_, values) => values && setValue('printerMode', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Printer Mode'
                        placeholder='Choose Printer Mode'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={listPrinterConnection?.data?.data || []}
                    renderOption={renderOptionsEnum}
                    getOptionLabel={(options: IPropsEnum) => options.value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.printerConnection || null}
                    onChange={(_, values) => values && setValue('printerConnection', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Printer Connection'
                        placeholder='Choose Printer Connection'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Active Auto Cut *</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                    >
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setActiveAutoCut(true)
                            }}
                          />
                        }
                        label='Yes'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setActiveAutoCut(false)
                            }}
                          />
                        }
                        label='No'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <NumericFormat
                    className='form-control'
                    label='Printer Port'
                    placeholder='Enter Printer Port'
                    color='primary'
                    fullWidth
                    required
                    allowNegative={false}
                    customInput={TextField}
                    value={watchState?.printerPort || ''}
                    onValueChange={(val: any) => setValue('printerPort', val.floatValue)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <NumericFormat
                    className='form-control'
                    label='Character Per Line'
                    placeholder='Enter Character Per Line'
                    color='primary'
                    fullWidth
                    required
                    allowNegative={false}
                    customInput={TextField}
                    value={watchState?.charPerLine || ''}
                    onValueChange={(val: any) => setValue('charPerLine', val.floatValue)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', gap: 3 }}>
                    <Button
                      size='large'
                      type='submit'
                      variant='contained'
                      disabled={mutation?.isLoading}
                      onClick={() => setIsSubmit(true)}
                    >
                      Submit
                    </Button>
                    <Button
                      size='large'
                      color='secondary'
                      variant='outlined'
                      onClick={toggleModalKeepEditing}
                      disabled={mutation?.isLoading}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    openModalKeepEditing,
    toggleModalKeepEditing,
    leavePage,
    listOutlet?.data?.data,
    watchState?.outlet,
    watchState?.stationName,
    watchState?.sharedName,
    watchState?.printerType,
    watchState?.printerMode,
    watchState?.printerConnection,
    watchState?.printerPort,
    watchState?.charPerLine,
    listPrinter?.data?.data,
    listPrinterType?.data?.data,
    listPrinterMode?.data?.data,
    listPrinterConnection?.data?.data,
    mutation?.isLoading,
    setValue
  ])

  return RenderForm1
}

export default AddPrinterKitchenDisplay
