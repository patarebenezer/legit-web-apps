/* React Imports */
import React, { useMemo, useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Autocomplete, Box, Button, Card, CardContent, Grid, Tab, Tabs, TextField, Typography } from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { Controller, useForm } from 'react-hook-form'
import { useGetListBrand, useGetListMenu, useGetListOutlet } from 'src/hooks'
import { LineChart, PerformancePercentageCard } from 'src/components'

/* Type Imports */
import type { IHomePageChartFilterFormValues, IPropsGetListActualSales } from 'src/types'
import { getPeriod } from 'src/utils'

const HomePageChartCard: React.FC = () => {
  /* Variables */
  const DEFAULT_FILTER_VALUE: IHomePageChartFilterFormValues = useMemo(
    () => ({
      forecastPeriode: null,
      brand: null,
      branch: null,
      item: null
    }),
    []
  )

  /* States */
  const [brandSearchQuery, setBrandSearchQuery] = useState('')
  const [activeForecastingTabIndex, setActiveForecastingTabIndex] = useState(0)
  const [chartFilterValue, setChartFilterValue] = useState<IPropsGetListActualSales | null>(null)

  /* Queries */
  const { data: branches } = useGetListOutlet()
  const { data: items } = useGetListMenu()
  const { data: brands, isLoading: isLoadingBrands } = useGetListBrand({
    search: brandSearchQuery
  })

  const forecastPeriodeOptions = useMemo(() => {
    /** Get last 6 periods */
    let firstDateOfPeriod = ''

    return Array.from(new Array(6), () => {
      const period = getPeriod(
        firstDateOfPeriod ? dayjs(firstDateOfPeriod).subtract(1, 'day').format('YYYY-MM-DD') : undefined
      )
      firstDateOfPeriod = period.firstDateOfPeriod
      return {
        label: dayjs(period.firstDateOfPeriod).format('MMMM YYYY'),
        value: dayjs(period.firstDateOfPeriod).format('YYYY-MM-DD')
      }
    })
  }, [])

  /* Hooks */
  const {
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { isDirty, isSubmitted }
  } = useForm<IHomePageChartFilterFormValues>({
    defaultValues: DEFAULT_FILTER_VALUE
  })

  /* Functions */
  const handleSearchBrand = debounce(setBrandSearchQuery, 500)

  const handleChartFilterSubmit = useCallback(
    (formValues: IHomePageChartFilterFormValues) => {
      reset(formValues)
      setChartFilterValue({
        period: formValues.forecastPeriode?.value as string,
        brandId: formValues.brand?.value === 'ALL' ? '' : formValues.brand?.value,
        branchName: formValues.branch === 'All' ? '' : (formValues.branch as string),
        itemName: formValues.item === 'All' ? '' : (formValues.item as string)
      })
    },
    [reset]
  )

  /* Effects */
  useEffect(() => {
    if (forecastPeriodeOptions) {
      setValue('forecastPeriode', forecastPeriodeOptions[0], { shouldDirty: true })
      setValue('brand', { label: 'All', value: 'ALL' }, { shouldDirty: true })
      setValue('branch', 'All', { shouldDirty: true })
      setValue('item', 'All', { shouldDirty: true })
      handleSubmit(handleChartFilterSubmit)()
    }
  }, [handleChartFilterSubmit, setValue, handleSubmit, forecastPeriodeOptions])

  /* Variables */
  const brandOptions = useMemo(() => {
    if (!brands) return []

    return [
      {
        label: 'All',
        value: 'ALL'
      }
    ].concat(
      brands.data.map(brand => ({
        label: brand.brandName,
        value: brand.brandId
      }))
    )
  }, [brands])

  return (
    <Card>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          sx={{ px: 5 }}
          value={activeForecastingTabIndex}
          onChange={(_, newValue) => setActiveForecastingTabIndex(newValue)}
        >
          <Tab label='Forecasting Menu' id='forecast-1' sx={{ px: 6, py: 7 }} />
          <Tab label='Forecasting Raw Material' id='forecast-2' sx={{ px: 6, py: 7 }} />
        </Tabs>
      </Box>
      <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
        <Grid container spacing={5}>
          <Grid item xs={12} md>
            <Controller
              control={control}
              name='forecastPeriode'
              rules={{ required: true }}
              defaultValue={null}
              render={({ field: { onChange, ...rest }, fieldState: { error } }) => {
                return (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    options={forecastPeriodeOptions}
                    getOptionLabel={option => option.label}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        error={!!error}
                        helperText={error?.message}
                        label='Select Forecast Periode'
                        placeholder='Select Forecast Periode'
                      />
                    )}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md>
            <Controller
              control={control}
              name='brand'
              defaultValue={null}
              rules={{ required: true }}
              render={({ field: { onChange, ...rest }, fieldState: { error } }) => {
                return (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    options={brandOptions}
                    filterOptions={x => x}
                    loading={isLoadingBrands}
                    getOptionLabel={option => option.label}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Brand'
                        placeholder='Brand'
                        error={!!error}
                        onChange={e => handleSearchBrand(e.target.value)}
                      />
                    )}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md>
            <Controller
              control={control}
              name='branch'
              defaultValue={null}
              rules={{ required: true }}
              render={({ field: { onChange, ...rest }, fieldState: { error } }) => {
                return (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    options={['All'].concat(branches?.data ?? [])}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField {...params} label='Branch' placeholder='Branch' error={!!error} />
                    )}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md>
            <Controller
              control={control}
              name='item'
              defaultValue={null}
              rules={{ required: true }}
              render={({ field: { onChange, ...rest }, fieldState: { error } }) => {
                return (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    options={['All'].concat(items?.data ?? [])}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => <TextField {...params} label='Item' placeholder='Item' error={!!error} />}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md>
            <Box
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                gap: 2,
                alignItems: 'center'
              }}
            >
              <Button fullWidth variant='contained' disabled={!isDirty} onClick={handleSubmit(handleChartFilterSubmit)}>
                Apply
              </Button>
              <Button
                fullWidth
                disabled={!isDirty && !isSubmitted}
                onClick={() => {
                  reset(DEFAULT_FILTER_VALUE)
                  setChartFilterValue(null)
                }}
              >
                Reset
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <LineChart
              showPromotions
              filter={chartFilterValue}
              dataType={activeForecastingTabIndex === 0 ? 'actual-sales' : 'actual-raw-material-sales'}
            />
          </Grid>
        </Grid>
      </CardContent>
      <CardContent>
        <Typography paddingBottom={2}>
          Insights for weekly quantity for:{' '}
          <Typography fontWeight={600} display='inline'>
            {dayjs(getPeriod().firstDateOfPeriod).format('MMMM YYYY')}
          </Typography>
        </Typography>
        <Typography color='#4C4E64AD'>Performance for this week is in line with historical benchmarks.</Typography>
      </CardContent>
      <CardContent>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={2}>
            <PerformancePercentageCard title='Expected Waste (By Historical)' value={-5} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <PerformancePercentageCard title='Expected Order Fullfilment (By Historical)' value={85} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <PerformancePercentageCard title='actuals over forecast (By Historical)' value={85} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <PerformancePercentageCard title='over yearly average (By Historical)' value={85} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <PerformancePercentageCard title='over quarterly average (By Historical)' value={-1.8} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <PerformancePercentageCard title='over monthly average (By Historical)' value={-0.2} />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default HomePageChartCard
