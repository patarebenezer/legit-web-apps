import React, { useCallback, useMemo, useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { isEmpty } from 'lodash'
import { IFormPaymentMethod, IPropsPaymentMethodExternalCode } from 'src/types'
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Typography,
  Box,
  FormControlLabel,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  InputAdornment,
  Switch,
  Breadcrumbs
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import {
  useGetListSalesMode,
  useGetOutletBySalesMode,
  useGetPaymentMethodType,
  useGetPaymentMethodById,
  useGetListAccount,
  useUpdatePaymentMethod,
  useGetPaymentMethodExternalCode
} from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import * as Utils from '@backoffice/utils'
import ModalInformation from 'src/components/ModalInformation'
import { NumericFormat } from 'react-number-format'
import { themeColor } from 'src/dummyData/themeColor'
import Dropzone from 'src/components/Dropzone'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'

export type Iprops = {
  paymentMethodId: string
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
  <Link passHref href='/payment-method-v2' color='error'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Payment Method
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    View Payment Method
  </Typography>
]

const EditPaymentMethodPage = (props: Iprops) => {
  let { paymentMethodId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  const getDetailPaymentMethod = useGetPaymentMethodById({ paymentMethodId })
  const { data: dataDetailPaymentMethod } = getDetailPaymentMethod

  const getListSalesMode = useGetListSalesMode()
  const { data: dataListSalesMode } = getListSalesMode

  // Get List Outlet By Sales Mode
  const mutationGetListOutletBySalesMode = useGetOutletBySalesMode()
  // Store data list outlet
  const [dataListOutlet, setDataListOutlet] = useState<any[]>([])
  const [cachDataListOutlet, setcachDataListOutlet] = useState<any[]>([])

  const [linkImage, setLinkImage] = useState<any>(null)
  const [isQr, setIsQr] = useState<boolean>()

  const getListPaymentMethodType = useGetPaymentMethodType()
  const { data: dataListPaymentMethodType } = getListPaymentMethodType

  const getListAccount = useGetListAccount()
  const { data: dataListAccount } = getListAccount

  const { data: paymentMethodExternalCode } = useGetPaymentMethodExternalCode()

  const mutationUpdatePaymentMethod = useUpdatePaymentMethod({ paymentMethodId })

  const { watch, setValue, handleSubmit } = useForm<IFormPaymentMethod>({
    defaultValues: {
      allSalesMode: false,
      themePayment: themeColor[0],
      isOpenCashDrawer: false,
      isAuthorization: false
    }
  })

  const watchState = watch()

  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])

  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const getDataListOutletBySalesMode = useCallback(
    (salesModeIds: string[], prefix?: string) => {
      try {
        mutationGetListOutletBySalesMode.mutate(
          { salesModeIds },
          {
            onSuccess(data: { data: React.SetStateAction<any[]> }) {
              if (prefix === 'onRefresh') {
                setcachDataListOutlet(data.data)
                setDataListOutlet(data.data)
              } else {
                setDataListOutlet(data.data)
              }
            },
            onError(err: any) {}
          }
        )
      } catch (error) {}
    },
    [mutationGetListOutletBySalesMode]
  )

  const findMapSalesMode = useCallback((data: any[], salesModeSelected: any[]) => {
    const tempOption = data
      ?.filter((list: { isActive: boolean }) => list.isActive)
      ?.filter(salesMode => salesModeSelected.some(id => salesMode.salesModeId === id))
      .map(({ salesModeId, salesModeName, isActive }) => ({
        key: salesModeId,
        value: salesModeId,
        label: salesModeName,
        isActive
      }))
    return tempOption
  }, [])

  const findMapOutletIds = useCallback((data: any[], outletIdsSelected: any[]) => {
    const tempOption = data
      .filter(outletIds => outletIdsSelected.some(id => outletIds.outletId === id))
      .map(({ outletId, outletName }) => ({
        outletId,
        outletName
      }))
    return tempOption
  }, [])

  const findMapPaymentMethodType = useCallback((data: any[], paymentMethodTypeSelected: any[]) => {
    const tempOption = data
      .filter(list => list.key === paymentMethodTypeSelected)
      .map(({ key, value, label }) => ({
        key,
        value,
        label
      }))
    return tempOption.length > 0 ? tempOption[0] : data
  }, [])

  const findMapAccount = useCallback((data: any[], accountSelected: any[]) => {
    const tempOption = data
      .filter(list => list.id === accountSelected)
      .map(({ id, value }) => ({
        id,
        value
      }))
    return tempOption.length > 0 ? tempOption[0] : data
  }, [])

  const findMapThemePayment = useCallback((data: any, themePaymentSelected: string) => {
    const tempOption = data
      .filter((list: { themeColor: string }) => list.themeColor === themePaymentSelected)
      .map((item: any) => ({
        id: item.id,
        themeColor: item.themeColor,
        themeColorName: item.themeColorName,
        fontColor: item.fontColor
      }))
    return tempOption.length > 0 ? tempOption[0] : data
  }, [])

  useEffect(() => {
    if (dataDetailPaymentMethod?.data?.salesModeIds) {
      const filterSalesModeIds = findMapSalesMode(dataListSalesMode?.data, dataDetailPaymentMethod?.data.salesModeIds)
      let tempSalesModeIds: string[] = []
      filterSalesModeIds?.forEach((item: any) => {
        tempSalesModeIds.push(item.value)
      })

      getDataListOutletBySalesMode(tempSalesModeIds, 'onRefresh')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataDetailPaymentMethod?.data])

  const mapOptionSalesMode = useCallback((lists: any) => {
    let tempOption: any = []

    tempOption = lists
      ?.filter((list: { isActive: boolean }) => list.isActive)
      .map((list: { salesModeId: string; salesModeName: string; isActive: boolean }) => {
        return {
          key: list.salesModeId,
          value: list.salesModeId,
          label: list.salesModeName,
          isActive: list.isActive
        }
      })

    return tempOption
  }, [])

  const mapOptionPaymentMethodType = useCallback((lists: any) => {
    let tempOption: any = []

    tempOption = lists?.map((list: { id: string; value: string }) => {
      return {
        key: list.id,
        value: list.value,
        label: list.value
      }
    })

    return tempOption
  }, [])

  const filterOptionSalesMode = useCallback(() => {
    if (watchState.salesModeIds) {
      return mapOptionSalesMode(dataListSalesMode?.data).filter(
        (val: any) => !watchState.salesModeIds?.some((item: { key: any }) => item?.key === val?.key)
      )
    } else {
      return mapOptionSalesMode(dataListSalesMode?.data)
    }
  }, [dataListSalesMode?.data, mapOptionSalesMode, watchState.salesModeIds])

  const filterOptionOutlet = useCallback(() => {
    if (watchState.outletIds) {
      return dataListOutlet.filter(
        (val: any) => !watchState.outletIds?.some((item: { outletId: any }) => item?.outletId === val?.outletId)
      )
    } else {
      return dataListOutlet
    }
  }, [dataListOutlet, watchState.outletIds])

  useEffect(() => {
    if (dataDetailPaymentMethod?.data) {
      setValue('allSalesMode', dataDetailPaymentMethod?.data.allSalesMode)
      dataListSalesMode?.data &&
        setValue('salesModeIds', findMapSalesMode(dataListSalesMode?.data, dataDetailPaymentMethod?.data.salesModeIds))

      if (dataDetailPaymentMethod?.data.allSalesMode == false) {
        setValue('outletIds', findMapOutletIds(cachDataListOutlet, dataDetailPaymentMethod?.data.outletIds))
      } else {
        setValue('outletIds', findMapOutletIds(cachDataListOutlet, dataDetailPaymentMethod?.data.outletIds))
      }

      setValue('paymentMethodName', dataDetailPaymentMethod?.data.paymentMethodName)
      setValue('paymentMethodCode', dataDetailPaymentMethod?.data.paymentMethodCode)
      setValue('merchantDiscountRate', dataDetailPaymentMethod?.data.merchantDiscountRate)
      setValue('printedCount', dataDetailPaymentMethod?.data.printedCount)
      setValue('isAuthorization', dataDetailPaymentMethod?.data.isAuthorization)
      setValue('isOpenCashDrawer', dataDetailPaymentMethod?.data.isOpenCashDrawer)
      setLinkImage(dataDetailPaymentMethod?.data?.logoUrl)
      setIsQr(dataDetailPaymentMethod?.data?.isNeedScanQr)
      setValue('isActive', dataDetailPaymentMethod?.data.isActive)
      setValue('themePayment', dataDetailPaymentMethod?.data.themePayment)
      setValue('sequence', dataDetailPaymentMethod?.data.sequence)
      setValue('paymentMethodExternalCode', dataDetailPaymentMethod?.data.paymentMethodExternalCode)
      dataListPaymentMethodType?.data &&
        setValue(
          'paymentMethodType',
          findMapPaymentMethodType(
            mapOptionPaymentMethodType(dataListPaymentMethodType?.data),
            dataDetailPaymentMethod?.data.paymentMethodType
          )
        )

      dataListAccount?.data &&
        setValue('account', findMapAccount(dataListAccount?.data, dataDetailPaymentMethod?.data.account))
    }
  }, [
    cachDataListOutlet,
    dataDetailPaymentMethod,
    dataListAccount?.data,
    dataListPaymentMethodType?.data,
    dataListSalesMode?.data,
    findMapAccount,
    findMapOutletIds,
    findMapPaymentMethodType,
    findMapSalesMode,
    findMapThemePayment,
    mapOptionPaymentMethodType,
    setValue
  ])

  const leavePage = useCallback(() => {
    router.push(`/payment-method-v2`)
  }, [router])

  const onSubmit = useCallback(
    (val: any) => {
      let tempSalesModeIds: string[] = []

      val.salesModeIds.forEach((item: { key: string }) => {
        tempSalesModeIds.push(item.key)
      })

      let tempOutletIds: number[] = []

      val.outletIds.forEach((item: { outletId: number }) => {
        tempOutletIds.push(item.outletId)
      })

      try {
        mutationUpdatePaymentMethod.mutate(
          {
            paymentMethodName: val.paymentMethodName,
            paymentMethodType: val.paymentMethodType.key,
            account: val.account.id,
            paymentMethodCode: val.paymentMethodCode,
            allSalesMode: val.allSalesMode,
            salesModeIds: tempSalesModeIds,
            outletIds: tempOutletIds,
            isAuthorization: val.isAuthorization,
            isOpenCashDrawer: val.isOpenCashDrawer,
            themePayment: {
              id: val.themePayment.id,
              themeColor: val.themePayment.themeColor,
              themeColorName: val.themePayment.themeColorName,
              fontColor: val.themePayment.fontColor
            },
            merchantDiscountRate: val.merchantDiscountRate,
            printedCount: val.printedCount,
            isActive: val.isActive,
            logoUrl: linkImage?.data?.data?.link ? linkImage?.data?.data?.link : linkImage ?? null,
            isNeedScanQr: isQr,
            sequence: val.sequence,
            paymentMethodExternalCode: val.paymentMethodExternalCode
          },
          {
            onSuccess(data) {
              if (data) {
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Update Payment Method'
                    })
                  )
                  router.push(`/payment-method-v2`)
                }
              }
            },
            onError(err) {}
          }
        )
      } catch (error) {}
    },
    [dispatch, isQr, linkImage, mutationUpdatePaymentMethod, router]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader
              title='View Payment Method'
              action={
                <Button variant='contained' onClick={() => toggleModalInformation()}>
                  Information
                </Button>
              }
            />
            <CardContent>
              <Grid container rowSpacing={6} columnSpacing={5}>
                <Grid item xs={12}>
                  <FormControl>
                    <FormLabel id='demo-row-radio-buttons-group-label'>All Salesmode?</FormLabel>
                    <RadioGroup
                      row
                      aria-labelledby='demo-row-radio-buttons-group-label'
                      value={watchState.allSalesMode}
                      onChange={(e: any) => {
                        setValue('salesModeIds', [])
                        setValue('outletIds', [])
                        e.target.value == 'true' ? setValue('allSalesMode', true) : setValue('allSalesMode', false)
                        if (e.target.value == 'true') {
                          let tempIdSalesMode: string[] = []
                          dataListSalesMode?.data
                            ?.filter((list: { isActive: boolean }) => list.isActive)
                            ?.forEach((item: { salesModeId: string }) => {
                              tempIdSalesMode.push(item.salesModeId)
                            })
                          getDataListOutletBySalesMode(tempIdSalesMode)
                        }
                        if (e.target.value == 'false') setDataListOutlet([])
                      }}
                    >
                      <FormControlLabel value={false} control={<Radio />} label='No' />
                      <FormControlLabel value={true} control={<Radio />} label='Yes' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                {!watchState.allSalesMode && (
                  <Grid item xs={12}>
                    <Autocomplete
                      id='combo-box-demo'
                      fullWidth
                      multiple
                      options={dataListSalesMode?.data ? filterOptionSalesMode() : []}
                      getOptionLabel={(option: any) => option.label}
                      value={watchState.salesModeIds || []}
                      onChange={(_, value: any[]) => {
                        setValue('salesModeIds', value)
                        setValue('outletIds', [])
                        let tempIdSalesMode: string[] = []
                        value?.forEach(item => {
                          tempIdSalesMode.push(item.key)
                        })
                        getDataListOutletBySalesMode(tempIdSalesMode)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Salesmode'
                          placeholder='Choose Salesmode'
                          color='primary'
                          InputLabelProps={{ shrink: true }}
                          required={isEmpty(watchState?.salesModeIds)}
                        />
                      )}
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    getOptionLabel={(option: any) => option.outletName}
                    options={filterOptionOutlet() ?? []}
                    value={watchState.outletIds || []}
                    onChange={(_, value) => {
                      setValue('outletIds', value)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Outlet'
                        placeholder='Choose Outlet'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        required={isEmpty(watchState?.outletIds)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    label='Payment Method Name'
                    className='form-control'
                    placeholder='Enter Payment Method Name'
                    value={watchState.paymentMethodName || ''}
                    fullWidth
                    color='error'
                    onChange={e => setValue('paymentMethodName', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    value={watchState.paymentMethodType || []}
                    getOptionLabel={(option: any) => option.label}
                    options={
                      dataListPaymentMethodType?.data ? mapOptionPaymentMethodType(dataListPaymentMethodType?.data) : []
                    }
                    onChange={(_, value) => {
                      value && setValue('paymentMethodType', value)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Payment Method Type'
                        placeholder='Choose Payment Method Type'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        required={isEmpty(watchState?.paymentMethodType)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    value={watchState.account || []}
                    getOptionLabel={(option: any) => option.value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    options={dataListAccount?.data || []}
                    onChange={(_, value) => {
                      value && setValue('account', value)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Account'
                        placeholder='Choose Account'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        required={isEmpty(watchState?.account)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    label='Payment Method Code'
                    className='form-control'
                    placeholder='Enter Payment Method Code'
                    fullWidth
                    color='error'
                    value={watchState.paymentMethodCode || ''}
                    InputLabelProps={{ shrink: true }}
                    onChange={e => {
                      if (e.target.value.length <= 12) {
                        setValue('paymentMethodCode', e.target.value)
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <NumericFormat
                    className='form-control'
                    label='Merchant Discount'
                    placeholder='Enter Merchant Discount'
                    color='primary'
                    fullWidth
                    required
                    value={watchState.merchantDiscountRate}
                    allowNegative={false}
                    isAllowed={values => {
                      return values.floatValue ? values.floatValue <= 100 : true
                    }}
                    customInput={TextField}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>%</InputAdornment>
                    }}
                    onValueChange={(val: any) => setValue('merchantDiscountRate', val.floatValue)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    label='Printed Count'
                    className='form-control'
                    placeholder='Enter Printed Count'
                    value={watchState.printedCount}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    color='error'
                    onKeyPress={event => {
                      if (!/[0-9]/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    onChange={e => {
                      const value = e.target.value.trim()
                      const parsedValue = parseInt(value)
                      if (value && !isNaN(parsedValue)) {
                        setValue('printedCount', parsedValue)
                      } else {
                        setValue('printedCount', 0)
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    label='Sequence'
                    className='form-control'
                    placeholder='Sequence'
                    fullWidth
                    color='primary'
                    InputLabelProps={{ shrink: true }}
                    value={watchState.sequence}
                    onKeyPress={event => {
                      if (!/[0-9]/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    onChange={e => {
                      const value = e.target.value.trim()
                      const parsedValue = parseInt(value)
                      if (value && !isNaN(parsedValue)) {
                        setValue('sequence', parsedValue)
                      } else {
                        setValue('sequence', 0)
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    getOptionLabel={(option: IPropsPaymentMethodExternalCode) => option.value}
                    value={
                      watchState.paymentMethodExternalCode ? { value: watchState.paymentMethodExternalCode } : null
                    }
                    options={paymentMethodExternalCode?.data ?? []}
                    onChange={(_, value: IPropsPaymentMethodExternalCode | null) => {
                      setValue('paymentMethodExternalCode', value?.value || '')
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='External Code'
                        placeholder='Choose External Code'
                        color='primary'
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <FormControl>
                    <FormLabel id='demo-row-radio-buttons-group-label'>Authorization Needed?</FormLabel>
                    <RadioGroup
                      row
                      aria-labelledby='demo-row-radio-buttons-group-label'
                      value={watchState.isAuthorization}
                      onChange={(e: any) => {
                        e.target.value == 'true'
                          ? setValue('isAuthorization', true)
                          : setValue('isAuthorization', false)
                      }}
                    >
                      <FormControlLabel value={false} control={<Radio />} label='No' />
                      <FormControlLabel value={true} control={<Radio />} label='Yes' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <FormControl>
                    <FormLabel id='demo-row-radio-buttons-group-label'>Flag Open Cashdrawer</FormLabel>
                    <RadioGroup
                      row
                      aria-labelledby='demo-row-radio-buttons-group-label'
                      value={watchState.isOpenCashDrawer}
                      onChange={(e: any) => {
                        e.target.value == 'true'
                          ? setValue('isOpenCashDrawer', true)
                          : setValue('isOpenCashDrawer', false)
                      }}
                    >
                      <FormControlLabel value={false} control={<Radio />} label='No' />
                      <FormControlLabel value={true} control={<Radio />} label='Yes' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Icon</Typography>
                  <Dropzone
                    setLinkImage={setLinkImage}
                    linkImage={linkImage}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  />
                </Grid>
                <Grid item xs={12} sx={{ paddingBottom: '28px' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isQr}
                        onChange={(_, val) => {
                          setIsQr(val)
                        }}
                      />
                    }
                    label='Scan Qr'
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={themeColor ?? []}
                    getOptionLabel={(option: any) => option.themeColorName}
                    isOptionEqualToValue={(option, value) => option.themeColor === value.themeColor}
                    value={watchState.themePayment}
                    onChange={(_, value) => {
                      value && setValue('themePayment', value)
                    }}
                    renderOption={(props, option: any) => (
                      <Box component='li' {...props}>
                        <Box
                          sx={{
                            backgroundColor: option.themeColor,
                            height: '20px',
                            width: '20px',
                            borderRadius: '5px'
                          }}
                          mr={2}
                        ></Box>
                        {option.themeColorName}
                      </Box>
                    )}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Theme Category on POS'
                        placeholder='Choose Theme Category on POS'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={5}>
                  <Typography variant='body2' component='p'>
                    Preview Button on POS
                  </Typography>
                  <Box
                    sx={{
                      width: '100%',
                      height: '100px',
                      borderRadius: '10px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      fontWeight: 'bold',
                      backgroundColor: watchState.themePayment.themeColor
                    }}
                  >
                    <Typography variant='body1' component='p' sx={{ color: watchState.themePayment.fontColor }}>
                      {watchState.themePayment.themeColorName}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <FormControl>
                    <FormLabel id='demo-row-radio-buttons-group-label'>Status</FormLabel>
                    <RadioGroup
                      row
                      aria-labelledby='demo-row-radio-buttons-group-label'
                      value={Boolean(watchState.isActive)}
                      onChange={(e: any) => {
                        e.target.value == 'true' ? setValue('isActive', true) : setValue('isActive', false)
                      }}
                    >
                      <FormControlLabel value={true} control={<Radio />} label='Active' />
                      <FormControlLabel value={false} control={<Radio />} label='Inactive' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 3 }}>
                    <Button
                      size='large'
                      type='submit'
                      variant='contained'
                      disabled={mutationUpdatePaymentMethod?.isLoading}
                    >
                      Submit
                    </Button>
                    <Button
                      size='large'
                      color='secondary'
                      variant='outlined'
                      onClick={toggleModalKeepEditing}
                      disabled={mutationUpdatePaymentMethod?.isLoading}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </form>

        <ModalInformation
          openModal={openDialogInformation}
          toggle={toggleModalInformation}
          data={dataDetailPaymentMethod?.data}
        />

        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    )
  }, [
    ability,
    dataDetailPaymentMethod?.data,
    dataListAccount?.data,
    dataListPaymentMethodType?.data,
    dataListSalesMode?.data,
    filterOptionOutlet,
    filterOptionSalesMode,
    getDataListOutletBySalesMode,
    handleSubmit,
    isQr,
    leavePage,
    linkImage,
    mapOptionPaymentMethodType,
    mutationUpdatePaymentMethod?.isLoading,
    onSubmit,
    openDialogInformation,
    openDialogKeepEditing,
    router.pathname,
    setValue,
    toggleModalInformation,
    toggleModalKeepEditing,
    watchState.account,
    watchState.allSalesMode,
    watchState.isActive,
    watchState.isAuthorization,
    watchState.isOpenCashDrawer,
    watchState.merchantDiscountRate,
    watchState.outletIds,
    watchState.paymentMethodCode,
    watchState.paymentMethodName,
    watchState.paymentMethodType,
    watchState.printedCount,
    watchState.salesModeIds,
    watchState.sequence,
    watchState.themePayment
  ])

  return RenderMain
}

export default EditPaymentMethodPage
