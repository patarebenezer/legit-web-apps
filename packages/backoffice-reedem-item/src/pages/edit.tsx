import React, { FC, useMemo, useCallback, useState, useEffect, SyntheticEvent, useContext } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Box,
  Button,
  Typography,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  debounce,
  InputAdornment,
  Breadcrumbs
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import columnHistory from './columnHistory'
import Autocomplete from '@mui/material/Autocomplete'
import { Refresh, FileUploadOutlined, Search } from '@mui/icons-material'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import * as Utils from '@backoffice/utils'
import { get } from 'lodash'
import {
  useGetAutoFillData,
  useGetDetailReedem,
  useGetListCustomerGroup,
  useGetListVoucherCode,
  useUpdateReedem,
  useGetListTableHistroy,
  useExportFile,
  useGetListTier
} from '../hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IPropsReedem } from 'src/types'
import { NumericFormat } from 'react-number-format'
import LinearProgress from '@mui/material/LinearProgress'
import type { PaginationState, SortingState } from '@tanstack/react-table'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import LinkNext from 'next/link'
import { NavigateNext } from '@mui/icons-material'
import { ModalChanges } from 'src/components'
import moment from 'moment'

const breadcrumbs = [
  <LinkNext passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </LinkNext>,
  <LinkNext passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Loyalty Program
    </Typography>
  </LinkNext>,
  <LinkNext passHref href='/reedem-item' color='error'>
    <Typography key='3'>Rewards Item</Typography>
  </LinkNext>,
  <Typography key='4' fontWeight='600'>
    View Reward Item
  </Typography>
]
const style = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  },
  '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2',
    color: '#9A9CB2'
  }
}

interface FormQuestion {
  tierId: string
  priceCoin?: number | null
  tierName?: string | null
}

const MainPage: FC<{ reedemItemId: string }> = props => {
  const { reedemItemId } = props
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const mutation = useUpdateReedem({ reedemItemId })
  const mutationExport = useExportFile({ reedemId: reedemItemId })
  const dispatch = useAppDispatch()
  const [paramsVoucherId, setParamsVoucherId] = useState<any>(-99)
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listVoucherCode } = useGetListVoucherCode()
  const { data: dataAutoFill } = useGetAutoFillData({ voucherId: paramsVoucherId })
  const { data: detailReedem, refetch } = useGetDetailReedem({ reedemItemId })
  const [validFromValue, setValidFromValue] = useState<string>('')
  const [priceValue, setPriceValue] = useState<any>()
  const [flag, setFlag] = useState<number>()
  const { data: listTier } = useGetListTier()

  //state for table history
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const initialFormQuestions: FormQuestion[] =
    dataAutoFill?.data?.tiers?.map((item: any) => ({
      tierId: item?.id || '',
      priceCoin: undefined
    })) || []
  const [priceTier, setPriceTier] = useState<FormQuestion[]>(initialFormQuestions)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }
  const [isModalConfirmOpen, setIsModalConfirmOpen] = useState<boolean>(false)
  const toggleModalConfirm = useCallback(() => {
    setIsModalConfirmOpen(prev => !prev)
  }, [setIsModalConfirmOpen])

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListTableHistroy({
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    reedemItemId
  })
  const { data: dataHistory, isError, isFetching, isLoading, refetch: refetchHistroy } = dataTable

  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IPropsReedem>()

  useEffect(() => {
    setValue('voucherId', detailReedem?.data?.voucherId)
    setParamsVoucherId(detailReedem?.data?.voucherId)
    setPriceTier(
      detailReedem?.data?.coinCosts?.map((item: any) => ({
        tierId: item?.tierId || '',
        priceCoin: item?.coinCost ? item?.coinCost : item?.coinCost === 0 ? 0 : undefined,
        tierName: item?.tierName || item?.name
      })) || []
    )
  }, [detailReedem?.data, setValue])

  useEffect(() => {
    if (dataAutoFill?.data?.tiers && flag === 1) {
      const updatedFormQuestions = dataAutoFill?.data?.tiers?.map((item: any) => ({
        tierId: item?.id || '',
        priceCoin: undefined,
        tierName: item?.tierName || item?.name
      }))
      setPriceTier(updatedFormQuestions)
      setFlag(0)
    }
  }, [dataAutoFill?.data?.tiers, flag])

  useEffect(() => {
    setPriceValue(dataAutoFill?.data?.price)
    setValue('price', dataAutoFill?.data?.price)
  }, [dataAutoFill?.data?.price, flag, setValue])

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `${detailReedem?.data?.voucherCode}_reedem_history.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, detailReedem?.data?.voucherCode, dispatch]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          gap: '2rem',
          p: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetchHistroy()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <>
              <Button
                disabled={mutationExport?.isLoading}
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={handleDropdownOpen}
              >
                Export
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => handleDropdownClose()}
                sx={{ '& .MuiMenu-paper': { width: 230 } }}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left'
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left'
                }}
              >
                <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
                  Excel
                </MenuItem>
                <Divider sx={{ mt: 0, mb: 1 }} />
                <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
                  CSV
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>
        <Grid item xs={12} md={3}></Grid>
        <Grid item xs={12} md={3}>
          <Box display='flex' alignItems='center' gap='1rem'>
            <TextField
              size='small'
              className='form-control'
              label='Search'
              fullWidth
              id='outlined-search'
              placeholder='Enter Search'
              onChange={e => {
                setIsDataSearch(e?.target?.value)
                if (!e?.target?.value) {
                  setIsDataSearchGo('')
                }
              }}
              value={isDataSearch}
            />
            <Button
              color='primary'
              sx={{ w: '40px', h: '40px' }}
              onClick={() => {
                setIsDataSearchGo(isDataSearch)
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [
    ability,
    router.pathname,
    mutationExport?.isLoading,
    anchorEl,
    isDataSearch,
    refetchHistroy,
    handleDropdownClose,
    onExportFile
  ])

  const onConfirm = useCallback(
    (val: any) => {
      console.log('<<masuk', val)
      toggleModalConfirm()
      return
    },
    [toggleModalConfirm]
  )

  const onSubmit = useCallback(
    (val: IPropsReedem) => {
      try {
        mutation.mutate(
          {
            voucherId: val.voucherId,
            price: priceTier,
            status: val.status
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/reedem-item')
                reset({
                  voucherId: '',
                  voucherCode: '',
                  qty: null,
                  periodeFrom: '',
                  periodeTo: '',
                  status: ''
                })
                refetch()
                if (isModalConfirmOpen) {
                  setIsModalConfirmOpen(false)
                }
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Succes Edit Reward Item'
                  })
                )
              }
            },
            onError(err) {
              console.log('error submit add notification', err)
            }
          }
        )
      } catch (error) {
        console.log('error submit add notification::', error)
      }
    },
    [dispatch, isModalConfirmOpen, mutation, priceTier, refetch, reset, router]
  )

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleChange = (event: any, id: string) => {
    const updatedFormQuestions = priceTier?.map(formQuestion => {
      if (formQuestion.tierId === id) {
        return {
          ...formQuestion,
          priceCoin: event,
          tierName: formQuestion?.tierName
        }
      }
      return formQuestion
    })
    setPriceTier(updatedFormQuestions)
  }

  const desiredOrder = ['Basic', 'Silver', 'Gold', 'Diamond', 'Black', 'Black (Shareholder)']
  const sortedTiers = priceTier?.sort((a: any, b: any) => {
    return desiredOrder.indexOf(a.name || a.tierName) - desiredOrder.indexOf(b.name || b.tierName)
  })

  const renderItems = useCallback(() => {
    return sortedTiers?.map((item: any, index: any) => (
      <React.Fragment key={index}>
        <Grid item xs={12} sm={2}>
          <Typography fontWeight='400' sx={{ mt: 3 }}>
            {item?.name ?? item?.tierName}
          </Typography>
        </Grid>
        <Grid item xs={12} sm={4}>
          <NumericFormat
            size='medium'
            placeholder='Price using Fooma coins'
            customInput={TextField}
            value={Math.round(item?.priceCoin)}
            thousandSeparator='.'
            decimalSeparator=','
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <Typography
                    sx={{
                      color: '#9ea0ab'
                    }}
                  >
                    coins
                  </Typography>
                </InputAdornment>
              )
            }}
            onValueChange={val => {
              handleChange(val.floatValue, item.tierId)
            }}
            color='error'
          />
        </Grid>
        <Grid item xs={12} sm={6}></Grid>
      </React.Fragment>
    ))
  }, [handleChange, sortedTiers])

  const RenderMain = useMemo(() => {
    if (!detailReedem?.data || !listCustomerGroup) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='medium' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <form onSubmit={handleSubmit(onConfirm)}>
          <Card>
            <CardHeader title='View Reward Item' />
            <CardContent>
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listVoucherCode?.data || []}
                    getOptionLabel={(options: any) => options.voucherCode || options}
                    onChange={(_, value) => {
                      setParamsVoucherId(value?.id),
                        setValue('voucherId', value?.id),
                        setFlag(1),
                        clearErrors('voucherCode')
                      clearErrors('price')
                      clearErrors('periodeFrom')
                      clearErrors('periodeTo')
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    defaultValue={listVoucherCode?.data?.find((e: any) => detailReedem?.data?.voucherId === e?.id) ?? 0}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('voucherId', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Voucher ID'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        color='error'
                        sx={style}
                        label='Voucher ID '
                        error={get(errors, 'voucherId.message', '') === '' ? false : true}
                        helperText={get(errors, 'voucherId.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={[]}
                    fullWidth
                    readOnly
                    sx={style}
                    disabled
                    value={
                      dataAutoFill?.data?.brands
                        ? dataAutoFill?.data?.brands.length === 0
                          ? [{ brandName: 'Select All' }]
                          : dataAutoFill?.data.brands
                        : []
                    }
                    getOptionLabel={(options: any) => options.brandName || options.name}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Brand'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        label='Brand'
                        color='error'
                        error={get(errors, 'brands.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    size='medium'
                    className='form-control'
                    label='Product Name'
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    fullWidth
                    placeholder='Enter Product Name'
                    value={dataAutoFill?.data?.productName}
                    InputLabelProps={{ shrink: true }}
                    {...register('productName')}
                    color='error'
                    error={get(errors, 'productName.message', '') === '' ? false : true}
                    helperText={get(errors, 'productName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <NumericFormat
                    size='medium'
                    label='Product Price'
                    value={Math.round(priceValue)}
                    placeholder='Product Price'
                    customInput={TextField}
                    readOnly
                    sx={style}
                    disabled
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    error={get(errors, 'price.message', '') === '' ? false : true}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position='start'>
                          <Typography
                            sx={{
                              color: '#9ea0ab'
                            }}
                          >
                            Rp
                          </Typography>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>

                {/* <Grid item xs={12} md={6}>
                  <NumericFormat
                    size='medium'
                    label='Coin Cost'
                    {...register('coinCost', {
                      required: 'This is required.'
                    })}
                    sx={style}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    value={detailReedem?.data?.coinCost}
                    placeholder='Coin Cost'
                    customInput={TextField}
                    InputLabelProps={{ shrink: true }}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    onValueChange={val => setValue('coinCost', val.floatValue)}
                    color='error'
                    error={get(errors, 'coinCost.message', '') === '' ? false : true}
                    helperText={get(errors, 'coinCost.message', undefined)}
                  />
                </Grid> */}
                <Grid item xs={12}>
                  <NumericFormat
                    size='medium'
                    label='Quota'
                    {...register('qty')}
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    value={dataAutoFill?.data?.qty}
                    InputLabelProps={{ shrink: true }}
                    placeholder='Quota'
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    onValueChange={val => setValue('qty', val.floatValue)}
                    color='error'
                    error={get(errors, 'qty.message', '') === '' ? false : true}
                    helperText={get(errors, 'qty.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    value={moment(dataAutoFill?.data?.validFrom).format('YYYY-MM-DD HH:mm')}
                    size='medium'
                    id='datetime-local'
                    label='Periode From'
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    type='datetime-local'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    // inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                    color='error'
                    error={get(errors, 'validFrom.message', '') === '' ? false : true}
                    helperText={get(errors, 'validFrom.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    value={moment(dataAutoFill?.data?.validTo).format('YYYY-MM-DD HH:mm')}
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    size='medium'
                    id='datetime-local'
                    label='Periode To'
                    type='datetime-local'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'validTo.message', '') === '' ? false : true}
                    helperText={get(errors, 'validTo.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='medium'
                    className='form-control'
                    label='Voucher Redeem Expired'
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    fullWidth
                    placeholder='Enter Voucher Redeem Expired'
                    value={dataAutoFill?.data?.expiredDays}
                    InputLabelProps={{ shrink: true }}
                    {...register('expiredDays')}
                    color='error'
                    error={get(errors, 'expiredDays.message', '') === '' ? false : true}
                    helperText={get(errors, 'expiredDays.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={[]}
                    readOnly
                    sx={style}
                    disabled
                    getOptionLabel={(options: any) => options.tierName || options?.name}
                    fullWidth
                    value={
                      dataAutoFill?.data?.tiers
                        ? dataAutoFill?.data?.tiers.length === 0 || listTier?.total === dataAutoFill?.data?.tiers.length
                          ? [{ tierName: 'Select All' }]
                          : dataAutoFill?.data?.tiers
                        : []
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Membership Tier'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        label='Membership Tier'
                        color='error'
                        error={get(errors, 'tiers.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={[]}
                    readOnly
                    sx={style}
                    disabled
                    value={dataAutoFill?.data?.excludeCustomerGroups || []}
                    getOptionLabel={(options: any) => options.name}
                    fullWidth
                    defaultValue={[]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Exclude Customer Group'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        label='Exclude Customer Group'
                        color='error'
                        error={get(errors, 'excludeCustomerGroups.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={[]}
                    readOnly
                    sx={style}
                    disabled
                    value={
                      dataAutoFill?.data?.customerGroups
                        ? dataAutoFill?.data?.customerGroups.length === 0
                          ? [{ customerGroupName: 'Select All' }]
                          : dataAutoFill?.data.customerGroups
                        : []
                    }
                    getOptionLabel={(options: any) => options.customerGroupName || options.name}
                    fullWidth
                    defaultValue={[]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Customer Group'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        label='Customer Group'
                        color='error'
                        error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                {/* <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                    <RadioGroup
                      sx={{ paddingLeft: 3 }}
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={detailReedem?.data?.status}
                    >
                      <FormControlLabel
                        value={'ACTIVE'}
                        control={
                          <Radio
                            size='medium'
                            {...register('status', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={'INACTIVE'}
                        control={
                          <Radio
                            size='medium'
                            {...register('status', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                    {errors?.status && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.status?.message}</>
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid> */}
              </Grid>
            </CardContent>
          </Card>
          <Card sx={{ mt: 5 }}>
            <CardContent
              sx={{
                display: 'flex'
              }}
            >
              <Typography fontWeight='500'>Set Product Price using Fooma Coins, per Tier</Typography>
            </CardContent>
            {!dataAutoFill?.data?.tiers ? (
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  my: '5rem'
                }}
              >
                <Typography variant='h5' fontWeight='500' className='mx-auto'>
                  No voucher selected
                </Typography>
                <Typography fontWeight='400' className='mx-auto'>
                  Please select the voucher first to view its tier
                </Typography>
              </CardContent>
            ) : (
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Grid container spacing={6}>
                  {renderItems()}
                  <Grid item xs={6}>
                    <Typography fontWeight='400'>
                      The customer can only use this voucher if he matches the voucher’s tier requirement. Otherwise,
                      Fooma will say that the voucher is “Not Eligible.”
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            )}
          </Card>
          <Card sx={{ mt: 5 }}>
            <CardContent
              sx={{
                pl: 5,
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 3
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  gap: 3
                }}
              >
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={() => {
                    reset({
                      voucherId: '',
                      voucherCode: '',
                      qty: null,
                      periodeFrom: '',
                      periodeTo: '',
                      status: ''
                    })
                    router.push(`/reedem-item`)
                  }}
                >
                  Cancel
                </Button>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button size='medium' type='submit' variant='contained' disabled={mutation?.isLoading}>
                    Save Changes
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ mt: '24px' }}>
            <CardHeader title='Reward voucher usage history' />
            <MaterialReactTable
              columns={columnHistory}
              data={dataHistory?.data ?? []} //data is undefined on first render
              enableRowNumbers
              rowNumberMode='static'
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualPagination
              manualSorting
              enableStickyHeader
              enableStickyFooter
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
              muiToolbarAlertBannerProps={
                isError
                  ? {
                      color: 'error',
                      children: 'Error loading data'
                    }
                  : undefined
              }
              renderTopToolbarCustomActions={renderToolbar}
              onGlobalFilterChange={handleChangeSearch}
              onPaginationChange={handleChangePagination}
              onSortingChange={setSorting}
              positionToolbarAlertBanner='bottom'
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableGlobalFilter={false}
              rowCount={dataHistory?.total ?? 0}
              state={{
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
          </Card>
        </form>
        <ModalChanges
          isModalOpen={isModalConfirmOpen}
          toggle={toggleModalConfirm}
          onSubmit={handleSubmit(val => onSubmit(val))}
          submit={mutation?.isLoading}
        />
      </>
    )
  }, [
    ability,
    clearErrors,
    dataAutoFill?.data.brands,
    dataAutoFill?.data.customerGroups,
    dataAutoFill?.data?.excludeCustomerGroups,
    dataAutoFill?.data?.expiredDays,
    dataAutoFill?.data?.productName,
    dataAutoFill?.data?.qty,
    dataAutoFill?.data?.tiers,
    dataAutoFill?.data?.validFrom,
    dataAutoFill?.data?.validTo,
    dataHistory?.data,
    dataHistory?.total,
    detailReedem?.data,
    errors,
    globalFilter,
    handleChangePagination,
    handleChangeSearch,
    handleSubmit,
    isError,
    isFetching,
    isLoading,
    isModalConfirmOpen,
    listCustomerGroup,
    listTier?.total,
    listVoucherCode?.data,
    mutation?.isLoading,
    onConfirm,
    onSubmit,
    pagination,
    priceValue,
    register,
    renderItems,
    renderToolbar,
    reset,
    router,
    setValue,
    sorting,
    toggleModalConfirm
  ])

  return RenderMain
}

export default MainPage
