/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Grid } from '@mui/material'

/* Third Party Imports */
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { TableSearch } from 'src/components'
import { marketingHomePageColumn } from 'src/helpers'
import { useGetListGeneratedForecast } from 'src/hooks'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'

const MarketingGeneratedForecastTableSection: React.FC = () => {
  /* States */
  const [searchQuery, setSearchQuery] = useState('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Queries */
  const {
    data: generatedForecast,
    isLoading: isLoadingGeneratedForecast,
    isFetching: isFetchingGeneratedForecast,
    isError
  } = useGetListGeneratedForecast({
    limit: pagination.pageSize,
    pageIndex: pagination.pageIndex,
    orderBy: 'createdAt',
    sortBy: 'desc',
    search: searchQuery
  })

  /* Functions */
  const handleSearchGeneratedForecast = debounce((value: string) => {
    setSearchQuery(value)
    setPagination(prev => ({ ...prev, pageIndex: 0 }))
  }, 1000)

  return (
    <Grid container spacing={5}>
      <Grid item xs={12}>
        <TableSearch
          placeholder='Search generated id here'
          value={searchQuery}
          onValueChange={handleSearchGeneratedForecast}
          onClear={() => {
            setSearchQuery('')
            setPagination({ pageSize: 10, pageIndex: 0 })
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MaterialReactTable
          manualPagination
          enableStickyHeader
          enableStickyFooter
          enableSorting={false}
          getRowId={row => row.id}
          enableTopToolbar={false}
          enableColumnActions={false}
          onPaginationChange={setPagination}
          positionToolbarAlertBanner='bottom'
          data={generatedForecast?.data ?? []}
          initialState={{ density: 'compact' }}
          rowCount={generatedForecast?.total ?? 0}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          state={{
            pagination,
            isLoading: isLoadingGeneratedForecast,
            showAlertBanner: isError,
            showProgressBars: isFetchingGeneratedForecast
          }}
          columns={marketingHomePageColumn(pagination.pageSize, pagination.pageIndex)}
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
          muiToolbarAlertBannerProps={
            isError
              ? {
                  color: 'error',
                  children: 'Error loading data'
                }
              : undefined
          }
        />
      </Grid>
    </Grid>
  )
}

export default MarketingGeneratedForecastTableSection
