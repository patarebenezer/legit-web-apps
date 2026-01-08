import React, { FC, useState, useCallback, SyntheticEvent, ChangeEvent } from 'react'
import {
  Grid,
  Breadcrumbs,
  Typography,
  Card,
  CardHeader,
  IconButton,
  CardContent,
  TextField,
  Autocomplete,
  Box,
  Button,
  Chip
} from '@mui/material'
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import {
  useGetBrandGroup,
  useGetDataBrand,
  useGetListDataOutlet,
  useModal,
  useGetDataSalesMode,
  useGetPaymentMethod,
  useGetDataTransactionReport,
  useGetDataTopWorstSalesMenu,
  useGetTotalCancelOrder,
  useGetCategoryOutletByOutletId
} from '../hooks'
import {
  Cancelled,
  ModalMultipleSelectedBrand,
  ModalMultipleSelectedGroup,
  ModalMultipleSelectedOutlet,
  ModalMultipleSelectedPaymentMethod,
  ModalMultipleSelectedPlatform,
  ModalMultipleSelectedSalesMode,
  TopWorst,
  TransactionReport
} from 'src/components'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'
import type { PaginationState } from '@tanstack/react-table'
import {
  IListBrand,
  IListBrandGroup,
  IListSalesMode,
  IListOutlet,
  IListPaymentMethod,
  IListPlatform,
  IListMenuCategory
} from 'src/types'
import dayjs from 'dayjs'

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/dashboard-sales' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Report</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Dashboard Sales
  </Typography>
]

const MainPage: FC = () => {
  const DateNow = dayjs().format('YYYY-MM-DD')

  /* Custom Hook */
  const [modalOpen, setModalOpen] = useModal(false)
  const [modalOpenBrand, setModalOpenBrand] = useModal(false)
  const [modalOpenSalesMode, setModalOpenSalesMode] = useModal(false)
  const [modalOpenOutlet, setModalOpenOutlet] = useModal(false)
  const [modalOpenPaymentMethod, setModalOpenPaymentMethod] = useModal(false)
  const [modalOpenPlatform, setModalOpenPlatform] = useModal(false)

  /* States */
  const [selectedFilterIdsGroup, setSelectedFilterIdsGroup] = useState<IListBrandGroup[]>([])
  const [selectedFilterIdsGroupName, setSelectedFilterIdsGroupName] = useState<IListBrandGroup[]>([])
  const [selectedFilterIdsBrand, setSelectedFilterIdsBrand] = useState<IListBrand[]>([])
  const [selectedFilterIdsBrandName, setSelectedFilterIdsBrandName] = useState<IListBrand[]>([])
  const [selectedFilterIdsSalesMode, setSelectedFilterIdsSalesMode] = useState<IListSalesMode[]>([])
  const [selectedFilterIdsSalesModeName, setSelectedFilterIdsSalesModeName] = useState<IListSalesMode[]>([])
  const [selectedFilterIdsOutlet, setSelectedFilterIdsOutlet] = useState<IListOutlet[]>([])
  const [selectedFilterIdsOutletName, setSelectedFilterIdsOutletName] = useState<IListOutlet[]>([])
  const [selectedFilterIdsPaymentMethod, setSelectedFilterIdsPaymentMethod] = useState<IListPaymentMethod[]>([])
  const [selectedFilterIdsPaymentMethodName, setSelectedFilterIdsPaymentMethodName] = useState<IListPaymentMethod[]>([])
  const [selectedFilterIdsPlatform, setSelectedFilterIdsPlatform] = useState<IListPlatform[]>([])
  const [selectedFilterIdsPlatformName, setSelectedFilterIdsPlatformName] = useState<IListPlatform[]>([])
  const [selectedFilterIdsMenuCategory, setSelectedFilterIdsMenuCategory] = useState<IListMenuCategory[]>([])
  const [selectedFilterIdsMenuCategoryName, setSelectedFilterIdsMenuCategoryName] = useState<IListMenuCategory[]>([])
  const [value, setValue] = useState<string>('1')
  const [globalFilterSalesMode, setGlobalFilterSalesMode] = useState<string>('')
  const [globalFilterBrand, setGlobalFilterBrand] = useState<string>('')
  const [globalFilterOutlet, setGlobalFilterOutlet] = useState<string>('')
  const [globalFilterPayment, setGlobalFilterPayment] = useState<string>('')
  const [globalFilterMenuCategory, setGlobalFilterMenuCategory] = useState<string>('')
  const [paginationSalesMode, setPaginationSalesMode] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 500
  })
  const [paginationBrand, setPaginationBrand] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 500
  })
  const [paginationOutlet, setPaginationOutlet] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 500
  })
  const [paginationPaymentMethod, setPaginationPaymentMethod] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 500
  })
  const [paginationMenuCategory, setPaginationMenuCategory] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 500
  })
  const [isActive, _setIsActive] = useState<boolean>()
  const [startDateTime, setStartDateTime] = useState<string>(DateNow)
  const [endDateTime, setEndDateTime] = useState<string>(DateNow)
  const [outletIds, setOutletIds] = useState<number[]>([])
  const [brandIds, setBrandIds] = useState<number[]>([])
  const [paymentMethodIds, setPaymentMethodIds] = useState<string[]>([])
  const [salesModeIds, setSalesModeIds] = useState<string[]>([])
  const [groups, setGroups] = useState<string[]>([])
  const [platformt, setPlatformt] = useState<string[]>([])
  const [startDates, setStartDates] = useState<string>('')
  const [endDates, setEndDates] = useState<string>('')

  /* Store */

  /* Queries */
  const { data: brandGroup, refetch: refetchGroup } = useGetBrandGroup()
  const {
    data: brand,
    isError: brandIsError,
    isLoading: brandIsLoading,
    isFetching: brandIsFetching,
    refetch: refetchBrand
  } = useGetDataBrand({
    globalFilterBrand,
    paginationBrand,
    group: selectedFilterIdsGroupName?.map(group => group?.groupBrand)
  })

  const {
    data: salesMode,
    isError: salesModeIsError,
    isLoading: salesModeIsLoading,
    isFetching: salesModeIsFetching,
    refetch: refetchSalesMode
  } = useGetDataSalesMode({
    globalFilterSalesMode,
    paginationSalesMode,
    isActive
  })

  const {
    data: outlet,
    isError: outletIsError,
    isLoading: outletIsLoading,
    isFetching: outletIsFetching,
    refetch: refetchOutlet
  } = useGetListDataOutlet({
    globalFilterOutlet,
    paginationOutlet,
    group: selectedFilterIdsGroupName?.map(group => group?.groupBrand),
    brandId: selectedFilterIdsBrandName?.map(brand => brand?.brandId)
  })

  const {
    data: paymentMethod,
    isError: paymentMethodIsError,
    isLoading: paymentMethodIsLoading,
    isFetching: paymentMethodIsFetching,
    refetch: refetchPaymentMethod
  } = useGetPaymentMethod({
    globalFilterPayment,
    paginationPaymentMethod,
    salesModeId: selectedFilterIdsSalesModeName?.map(salesModeId => salesModeId?.salesModeId),
    outletId: selectedFilterIdsOutletName?.map(outletId => outletId?.outletId)
  })

  const {
    data: transactionReport,
    refetch: refetchTransactionReport,
    isFetching: transactionReportFetching
  } = useGetDataTransactionReport({
    outletId: outletIds,
    brandId: brandIds,
    paymentMethodCode: paymentMethodIds,
    salesModeId: salesModeIds,
    group: groups,
    platform: platformt,
    startDate: startDates,
    endDate: endDates
  })

  const {
    data: topWorstSalesMenu,
    isError: topWorstSalesMenuIsError,
    isLoading: topWorstSalesMenuIsLoading,
    isFetching: topWorstSalesMenuIsFetching,
    refetch: refetchTopWorst
  } = useGetDataTopWorstSalesMenu({
    salesModeId: salesModeIds,
    brandId: brandIds,
    outletId: outletIds,
    group: groups,
    channel: platformt,
    paymentMethodCode: paymentMethodIds,
    menuCategoryId: selectedFilterIdsMenuCategoryName?.map(menuCategory => menuCategory?.menuCategoryId),
    startDate: startDates,
    endDate: endDates
  })

  const {
    data: totalCancelOrder,
    refetch: refetchTotalCancelOrder,
    isFetching: totalCancelOrderIsFetching
  } = useGetTotalCancelOrder({
    group: groups,
    salesModeId: salesModeIds,
    brandId: brandIds,
    outletId: outletIds,
    channel: platformt,
    paymentMethodCode: paymentMethodIds,
    startDate: startDates,
    endDate: endDates
  })

  const {
    data: menuCategory,
    isError: isErrorMenuCategory,
    isLoading: isLoadingMenuCategory,
    isFetching: isFetchingMenuCategory,
    refetch: refetchMenuCategory
  } = useGetCategoryOutletByOutletId({
    outletId: outletIds,
    salesModeId: salesModeIds,
    brandId: brandIds,
    globalFilterMenuCategory,
    paginationMenuCategory
  })

  const platforms = [
    {
      id: 'POS-LITE',
      platform: 'POS-LITE'
    },
    {
      id: 'FOOMA',
      platform: 'FOOMA'
    },
    {
      id: 'POS',
      platform: 'POS'
    }
  ]
  /* Functions */
  const toggleMultipleSelectedGroup = useCallback(() => {
    setModalOpen(!modalOpen)
  }, [modalOpen, setModalOpen])

  const toggleMultipleSelectedBrand = useCallback(() => {
    setModalOpenBrand(!modalOpenBrand)
  }, [modalOpenBrand, setModalOpenBrand])

  const toggleMultipleSelectedSalesMode = useCallback(() => {
    setModalOpenSalesMode(!modalOpenSalesMode)
  }, [modalOpenSalesMode, setModalOpenSalesMode])

  const toggleMultipleSelectedOutlet = useCallback(() => {
    setModalOpenOutlet(!modalOpenOutlet)
  }, [modalOpenOutlet, setModalOpenOutlet])

  const toggleMultipleSelectedPaymentMethod = useCallback(() => {
    setModalOpenPaymentMethod(!modalOpenPaymentMethod)
  }, [modalOpenPaymentMethod, setModalOpenPaymentMethod])

  const toggleMultipleSelectedPlatform = useCallback(() => {
    setModalOpenPlatform(!modalOpenPlatform)
  }, [modalOpenPlatform, setModalOpenPlatform])

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }

  const handleStartDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedStartDate = event.target.value
    setStartDateTime(selectedStartDate)
  }

  const handleEndDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedEndDate = event.target.value
    setEndDateTime(selectedEndDate)
  }

  const setDataFilterId = useCallback(() => {
    setOutletIds(selectedFilterIdsOutlet.map(outlet => outlet.outletId || 0))
    setBrandIds(selectedFilterIdsBrand.map(brand => brand.brandId || 0))
    setPaymentMethodIds(selectedFilterIdsPaymentMethod.map(payment => payment.paymentMethodCode || ''))
    setSalesModeIds(selectedFilterIdsSalesMode.map(sales => sales.salesModeId || ''))
    setGroups(selectedFilterIdsGroup.map(group => group.groupBrand))
    setPlatformt(selectedFilterIdsPlatform.map(plat => plat.platform))
    setStartDates(startDateTime)
    setEndDates(endDateTime)
  }, [
    endDateTime,
    selectedFilterIdsBrand,
    selectedFilterIdsGroup,
    selectedFilterIdsOutlet,
    selectedFilterIdsPaymentMethod,
    selectedFilterIdsPlatform,
    selectedFilterIdsSalesMode,
    startDateTime
  ])

  const handleSearch = () => {
    if (startDateTime <= endDateTime) {
      if (!transactionReportFetching) {
        refetchTransactionReport()
      }
      if (!topWorstSalesMenuIsFetching) {
        refetchTopWorst()
      }
      if (!totalCancelOrderIsFetching) {
        refetchTotalCancelOrder()
      }
      setDataFilterId()
    }
  }

  const renderTags = (value: any, getTagProps: any) => {
    const moreCount = value.length - 3
    return value
      .slice(0, 3)
      .map((option: any, index: any) => <Chip label={option} {...getTagProps({ index })} key={option} />)
      .concat(moreCount > 0 && <Chip label={`+${moreCount} more`} key='more' />)
  }

  return (
    <>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Grid marginTop={10}>
        <Card>
          <CardHeader
            title='Filter'
            action={<IconButton size='small' aria-label='settings' className='card-more-options'></IconButton>}
          />
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  id='combo-box-demo'
                  disablePortal
                  fullWidth
                  getOptionLabel={(options: any) => options}
                  value={selectedFilterIdsGroupName?.map(groups => groups?.groupBrand)}
                  options={selectedFilterIdsGroupName?.map(groups => groups?.groupBrand)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      label='Group'
                      placeholder='Choose Group'
                      color='primary'
                      onClick={() => toggleMultipleSelectedGroup()}
                      disabled
                    />
                  )}
                  renderTags={renderTags}
                  onChange={(event, value) => {
                    setSelectedFilterIdsGroupName(value.map(group => ({ groupBrand: group })))
                    setSelectedFilterIdsGroup(value.map(group => ({ groupBrand: group })))
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  id='combo-box-demo'
                  disablePortal
                  fullWidth
                  getOptionLabel={option => option}
                  value={selectedFilterIdsSalesModeName?.map(sales => sales?.salesModeName)}
                  options={selectedFilterIdsSalesModeName?.map(sales => sales?.salesModeName)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      label='Sales mode'
                      placeholder='Choose Sales Mode'
                      color='primary'
                      onClick={() => toggleMultipleSelectedSalesMode()}
                      disabled
                    />
                  )}
                  renderTags={renderTags}
                  onChange={(event, value) => {
                    const updatedSelectedFilterIdsSalesMode = selectedFilterIdsSalesModeName.filter(sales =>
                      value.includes(sales.salesModeName)
                    )
                    setSelectedFilterIdsSalesModeName(updatedSelectedFilterIdsSalesMode)
                    setSelectedFilterIdsSalesMode(updatedSelectedFilterIdsSalesMode)
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  id='combo-box-demo'
                  disablePortal
                  fullWidth
                  getOptionLabel={(options: any) => options}
                  value={selectedFilterIdsBrandName?.map(brands => brands?.brandName)}
                  options={selectedFilterIdsBrandName?.map(brands => brands?.brandName)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      label='Brand'
                      placeholder='Choose brand'
                      color='primary'
                      onClick={() => toggleMultipleSelectedBrand()}
                      disabled
                    />
                  )}
                  renderTags={renderTags}
                  onChange={(event, value) => {
                    const updatedSelectedFilterIdsBrand = selectedFilterIdsBrandName.filter(brands =>
                      value.includes(brands.brandName)
                    )
                    setSelectedFilterIdsBrandName(updatedSelectedFilterIdsBrand)
                    setSelectedFilterIdsBrand(updatedSelectedFilterIdsBrand)
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  id='combo-box-demo'
                  disablePortal
                  fullWidth
                  getOptionLabel={(options: any) => options}
                  value={selectedFilterIdsOutletName?.map(outs => outs?.outletName)}
                  options={selectedFilterIdsOutletName?.map(outs => outs?.outletName)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      label='Outlet'
                      placeholder='Choose Outlet'
                      color='primary'
                      onClick={() => toggleMultipleSelectedOutlet()}
                      disabled
                    />
                  )}
                  renderTags={renderTags}
                  onChange={(event, value) => {
                    const updatedSelectedFilterIdsOutlet = selectedFilterIdsOutletName.filter(outs =>
                      value.includes(outs.outletName)
                    )
                    setSelectedFilterIdsOutletName(updatedSelectedFilterIdsOutlet)
                    setSelectedFilterIdsOutlet(updatedSelectedFilterIdsOutlet)
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  id='combo-box-demo'
                  disablePortal
                  fullWidth
                  getOptionLabel={(options: any) => options}
                  value={selectedFilterIdsPlatformName?.map(plafs => plafs?.platform)}
                  options={selectedFilterIdsPlatformName?.map(plafs => plafs?.platform)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      label='Platform'
                      placeholder='Choose Platform'
                      color='primary'
                      onClick={() => toggleMultipleSelectedPlatform()}
                      disabled
                    />
                  )}
                  renderTags={renderTags}
                  onChange={(event, value) => {
                    setSelectedFilterIdsPlatformName(value.map(plafs => ({ platform: plafs })))
                    setSelectedFilterIdsPlatform(value.map(plafs => ({ platform: plafs })))
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  id='combo-box-demo'
                  disablePortal
                  fullWidth
                  getOptionLabel={(options: any) => options}
                  value={selectedFilterIdsPaymentMethodName?.map(payments => payments?.paymentMethodName)}
                  options={selectedFilterIdsPaymentMethodName?.map(payments => payments?.paymentMethodName)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      label='Payment method'
                      placeholder='Choose Payment Method'
                      color='primary'
                      onClick={() => toggleMultipleSelectedPaymentMethod()}
                      disabled
                    />
                  )}
                  renderTags={renderTags}
                  onChange={(event, value) => {
                    const updatedSelectedFilterIdsPaymentMethod = selectedFilterIdsPaymentMethodName.filter(payments =>
                      value.includes(payments.paymentMethodName)
                    )
                    setSelectedFilterIdsPaymentMethodName(updatedSelectedFilterIdsPaymentMethod)
                    setSelectedFilterIdsPaymentMethod(updatedSelectedFilterIdsPaymentMethod)
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  className='form-control'
                  label='Start Date'
                  color='primary'
                  type='date'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  value={startDateTime || ''}
                  onChange={handleStartDateChange}
                  error={startDateTime > endDateTime}
                  helperText={
                    startDateTime > endDateTime
                      ? `Start Date must be equal to or less than End Date (${endDateTime})`
                      : ''
                  }
                  inputProps={{ max: DateNow }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  className='form-control'
                  label='End Date'
                  color='primary'
                  type='date'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  value={endDateTime || ''}
                  onChange={handleEndDateChange}
                  error={startDateTime > endDateTime}
                  helperText={
                    startDateTime > endDateTime
                      ? `End Date must be equal or greater than Start Date (${startDateTime})`
                      : ''
                  }
                  inputProps={{ max: DateNow }}
                />
              </Grid>
            </Grid>
            <Grid item xs={12} sm={6} marginTop={8}>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Button size='large' type='submit' variant='contained' onClick={handleSearch}>
                  Search
                </Button>
              </Box>
            </Grid>
          </CardContent>
        </Card>
        <Grid item xs={12} md={6}>
          <ModalMultipleSelectedGroup
            openModal={modalOpen}
            selectedFilterIds={selectedFilterIdsGroup}
            setSelectedFilterIds={setSelectedFilterIdsGroup}
            setSelectedFilterIdsGroupName={setSelectedFilterIdsGroupName}
            selectedFilterIdsGroupName={selectedFilterIdsGroupName}
            toggle={toggleMultipleSelectedGroup}
            dataBrandGroup={brandGroup?.data ?? []}
            refetch={refetchGroup}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalMultipleSelectedBrand
            openModal={modalOpenBrand}
            selectedFilterIds={selectedFilterIdsBrand}
            setSelectedFilterIds={setSelectedFilterIdsBrand}
            selectedFilterIdsBrandName={selectedFilterIdsBrandName}
            setSelectedFilterIdsBrandName={setSelectedFilterIdsBrandName}
            toggle={toggleMultipleSelectedBrand}
            dataBrand={brand?.data?.data ?? []}
            dataRow={brand?.data}
            isError={brandIsError}
            isLoading={brandIsLoading}
            isFetching={brandIsFetching}
            globalFilter={globalFilterBrand}
            setGlobalFilter={setGlobalFilterBrand}
            pagination={paginationBrand}
            setPagination={setPaginationBrand}
            refetch={refetchBrand}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalMultipleSelectedSalesMode
            openModal={modalOpenSalesMode}
            selectedFilterIds={selectedFilterIdsSalesMode}
            selectedFilterIdsSalesModeName={selectedFilterIdsSalesModeName}
            setSelectedFilterIds={setSelectedFilterIdsSalesMode}
            setSelectedFilterIdsSalesModeName={setSelectedFilterIdsSalesModeName}
            toggle={toggleMultipleSelectedSalesMode}
            dataSalesMode={salesMode?.data?.data ?? []}
            dataRow={salesMode?.data}
            isError={salesModeIsError}
            isLoading={salesModeIsLoading}
            isFetching={salesModeIsFetching}
            globalFilter={globalFilterSalesMode}
            setGlobalFilter={setGlobalFilterSalesMode}
            pagination={paginationSalesMode}
            setPagination={setPaginationSalesMode}
            refetch={refetchSalesMode}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalMultipleSelectedOutlet
            openModal={modalOpenOutlet}
            selectedFilterIds={selectedFilterIdsOutlet}
            selectedFilterIdsOutletName={selectedFilterIdsOutletName}
            setSelectedFilterIds={setSelectedFilterIdsOutlet}
            setSelectedFilterIdsOutletName={setSelectedFilterIdsOutletName}
            toggle={toggleMultipleSelectedOutlet}
            dataOutlet={outlet?.data?.data ?? []}
            dataRow={outlet?.data}
            isError={outletIsError}
            isLoading={outletIsLoading}
            isFetching={outletIsFetching}
            globalFilter={globalFilterOutlet}
            setGlobalFilter={setGlobalFilterOutlet}
            pagination={paginationOutlet}
            setPagination={setPaginationOutlet}
            refetch={refetchOutlet}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalMultipleSelectedPaymentMethod
            openModal={modalOpenPaymentMethod}
            selectedFilterIds={selectedFilterIdsPaymentMethod}
            selectedFilterIdsPaymentMethodName={selectedFilterIdsPaymentMethodName}
            setSelectedFilterIds={setSelectedFilterIdsPaymentMethod}
            setSelectedFilterIdsPaymentMethodName={setSelectedFilterIdsPaymentMethodName}
            toggle={toggleMultipleSelectedPaymentMethod}
            dataPaymentMethod={paymentMethod?.data?.data ?? []}
            dataRow={paymentMethod?.data}
            isError={paymentMethodIsError}
            isLoading={paymentMethodIsLoading}
            isFetching={paymentMethodIsFetching}
            globalFilter={globalFilterPayment}
            setGlobalFilter={setGlobalFilterPayment}
            pagination={paginationPaymentMethod}
            setPagination={setPaginationPaymentMethod}
            refetch={refetchPaymentMethod}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalMultipleSelectedPlatform
            openModal={modalOpenPlatform}
            selectedFilterIds={selectedFilterIdsPlatform}
            selectedFilterIdsPlatformName={selectedFilterIdsPlatformName}
            setSelectedFilterIds={setSelectedFilterIdsPlatform}
            setSelectedFilterIdsPlatformName={setSelectedFilterIdsPlatformName}
            toggle={toggleMultipleSelectedPlatform}
            dataPlatform={platforms ?? []}
          />
        </Grid>
      </Grid>
      <Grid marginTop={10}>
        <TabContext value={value}>
          <TabList
            variant='scrollable'
            allowScrollButtonsMobile
            sx={{ mt: 2 }}
            onChange={handleChange}
            aria-label='forced scroll tabs example'
          >
            <Tab value='1' label='TRANSACTION REPORT' />
            <Tab value='2' label='TOP & WORST' />
            <Tab value='3' label='CANCELLED' />
          </TabList>
          <TabPanel value='1'>
            <Typography>
              <TransactionReport
                dataTransactionReport={transactionReport?.data?.data.transaction ?? []}
                dataVoidTransaction={transactionReport?.data?.data.voidTransaction ?? []}
                voucherTransaction={transactionReport?.data?.data.voucherTransaction ?? []}
              />
            </Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>
              <TopWorst
                dataTopMenu={topWorstSalesMenu?.data?.data.listTopMenu ?? []}
                dataWorstMenu={topWorstSalesMenu?.data?.data.listWorstMenu ?? []}
                dataNoSalesMenu={topWorstSalesMenu?.data?.data.listNoSalesMenu ?? []}
                dataMenuCategory={menuCategory?.data?.data ?? []}
                selectedFilterIds={selectedFilterIdsMenuCategory}
                setSelectedFilterIds={setSelectedFilterIdsMenuCategory}
                setSelectedFilterIdsMenuCategoryName={setSelectedFilterIdsMenuCategoryName}
                selectedFilterIdsMenuCategoryName={selectedFilterIdsMenuCategoryName}
                isError={topWorstSalesMenuIsError}
                isLoading={topWorstSalesMenuIsLoading}
                isFetching={topWorstSalesMenuIsFetching}
                isErrorCategory={isErrorMenuCategory}
                isLoadingCategory={isLoadingMenuCategory}
                isFetchingCategory={isFetchingMenuCategory}
                globalFilter={globalFilterMenuCategory}
                setGlobalFilter={setGlobalFilterMenuCategory}
                pagination={paginationMenuCategory}
                setPagination={setPaginationMenuCategory}
                dataRow={menuCategory?.data}
                refetch={refetchMenuCategory}
              />
            </Typography>
          </TabPanel>
          <TabPanel value='3'>
            <Typography>
              <Cancelled
                dataTotalClose={totalCancelOrder?.data?.data.totalClose ?? 0}
                dataTotalMinus={totalCancelOrder?.data?.data.totalMinus ?? 0}
                dataTotalOos={totalCancelOrder?.data?.data.totalOos ?? 0}
              />
            </Typography>
          </TabPanel>
        </TabContext>
      </Grid>
    </>
  )
}

export default MainPage
