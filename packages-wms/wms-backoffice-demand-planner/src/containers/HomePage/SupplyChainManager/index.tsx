/* React Imports */
import React, { useMemo, useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Grid, Typography, Breadcrumbs, Stack } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { HomePageChartCard, TableSearch } from 'src/components'
import { supplyChainManagerHomePageColumn } from 'src/helpers'
import { useGetListAnalyzeScp } from 'src/hooks'

/* Type Imports */
import type { PaginationState, SortingState } from '@tanstack/react-table'

const breadcrumbs = [
  <Link key='1' href='/' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Home
    </Typography>
  </Link>,
  <Typography key='2' fontWeight='600'>
    Demand Planner
  </Typography>
]

const SupplyChainManagerHomePage: React.FC = () => {
  /* States */
  const [searchQuery, setSearchQuery] = useState('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Queries */
  const {
    data: analyzedForecast,
    isLoading: isLoadingAnalyzedForecast,
    isFetching: isFetchingAnalyzedForecast,
    isError
  } = useGetListAnalyzeScp({
    pagination,
    search: searchQuery
  })

  /** Functions */
  const handleSearchAnalyzedForecast = debounce((value: string) => {
    setSearchQuery(value)
    setPagination(prev => ({ ...prev, pageIndex: 0 }))
  }, 1000)

  /* Render Functions */
  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Demand Planner' />
        </Card>
        <HomePageChartCard />
        <Card>
          <CardHeader title='REQUEST ANALYZE FORECAST' titleTypographyProps={{ color: '#64748B' }} />
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <TableSearch
                  placeholder='Search analyzed id here'
                  value={searchQuery}
                  onValueChange={handleSearchAnalyzedForecast}
                  onClear={() => {
                    setSearchQuery('')
                    setPagination({ pageSize: 10, pageIndex: 0 })
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MaterialReactTable
                  manualPagination
                  columns={supplyChainManagerHomePageColumn(pagination.pageSize, pagination.pageIndex)}
                  onSortingChange={setSorting}
                  onPaginationChange={setPagination}
                  data={analyzedForecast?.data ?? []}
                  enableTopToolbar={false}
                  enableSorting={false}
                  enableColumnActions={false}
                  enableStickyHeader
                  enableStickyFooter
                  initialState={{ density: 'compact' }}
                  rowCount={analyzedForecast?.total ?? 0}
                  state={{
                    pagination,
                    isLoading: isLoadingAnalyzedForecast,
                    showAlertBanner: isError,
                    showProgressBars: isFetchingAnalyzedForecast,
                    sorting
                  }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer'
                    }
                  })}
                  muiTableHeadRowProps={() => ({
                    sx: {
                      backgroundColor: '#F5F5F7'
                    }
                  })}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Stack>
    )
  }, [
    pagination,
    handleSearchAnalyzedForecast,
    analyzedForecast?.total,
    analyzedForecast?.data,
    isError,
    isFetchingAnalyzedForecast,
    isLoadingAnalyzedForecast,
    searchQuery,
    sorting
  ])

  return RenderMain
}

export default SupplyChainManagerHomePage
