/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Grid } from '@mui/material'

/* Third Party Imports */
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { TableSearch } from 'src/components'
import { demandPlannerHomePageAnalyzedTabColumn } from 'src/helpers'
import { useGetListAnalyzedForecast } from 'src/hooks'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'

const AnalyzedForecastTableSection: React.FC = () => {
  /* States */
  const [searchQuery, setSearchQuery] = useState('')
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
  } = useGetListAnalyzedForecast({
    pagination,
    search: searchQuery
  })

  /* Functions */
  const handleSearchAnalyzedForecast = debounce((value: string) => {
    setSearchQuery(value)
    setPagination(prev => ({ ...prev, pageIndex: 0 }))
  }, 1000)

  return (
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
          enableStickyHeader
          enableStickyFooter
          enableSorting={false}
          enableTopToolbar={false}
          enableColumnActions={false}
          getRowId={row => row.analyzeId}
          onPaginationChange={setPagination}
          positionToolbarAlertBanner='bottom'
          data={analyzedForecast?.data ?? []}
          initialState={{ density: 'compact' }}
          rowCount={analyzedForecast?.total ?? 0}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          columns={demandPlannerHomePageAnalyzedTabColumn(pagination.pageSize, pagination.pageIndex)}
          state={{
            pagination,
            isLoading: isLoadingAnalyzedForecast,
            showAlertBanner: isError,
            showProgressBars: isFetchingAnalyzedForecast
          }}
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

export default AnalyzedForecastTableSection
