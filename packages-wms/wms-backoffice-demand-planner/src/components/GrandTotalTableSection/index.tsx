/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Box, Button, Grid } from '@mui/material'

/* Third Party Imports */
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { TableSearch } from 'src/components'
import { analyzeForecastGrandTotal } from 'src/helpers'
import { useGetListGrandTotalAnalyzeById } from 'src/hooks'

/* Type Imports */
import type { IProps } from './types'
import type { PaginationState } from '@tanstack/react-table'

const GrandTotalTableSection: React.FC<IProps> = props => {
  const {
    id,
    viewOnly = true,
    week,
    outletFilter,
    onFilterButtonClick,
    onFinishUpdateQuantity,
    onStartUpdateQuantity
  } = props

  /* States */
  const [tableFilter, setTableFilter] = useState({
    search: ''
  })
  const [pagination, setPagination] = useState<PaginationState>({
    pageSize: 10,
    pageIndex: 0
  })

  /* Queries */
  const {
    data: grandTotal,
    isLoading,
    isFetching,
    isError
  } = useGetListGrandTotalAnalyzeById({
    id,
    limit: pagination.pageSize,
    pageIndex: pagination.pageIndex,
    orderBy: 'createdAt',
    sortBy: 'desc',
    search: tableFilter.search,
    week: week ?? undefined,
    outlet: outletFilter
      ?.reduce((total, outlet) => {
        if (!outlet.checked) return total

        return [...total, outlet.outletCode]
      }, [] as string[])
      .join(',')
  })

  /* Functions */
  const handleSearchMenu = debounce((value: string) => {
    setTableFilter(prev => ({
      ...prev,
      search: value
    }))
  }, 500)

  return (
    <Box sx={{ border: '1px solid #CBD5E1', borderRadius: '16px', overflow: 'hidden' }}>
      <Grid container spacing={5} sx={{ p: 5, alignItems: 'center' }}>
        <Grid item xs={12} md>
          <TableSearch
            placeholder='Search item here'
            value={tableFilter.search}
            onValueChange={handleSearchMenu}
            onClear={() =>
              setTableFilter(prev => ({
                ...prev,
                search: ''
              }))
            }
          />
        </Grid>
        <Grid item xs={12} md='auto'>
          <Button fullWidth size='large' variant='outlined' onClick={onFilterButtonClick}>
            Filter
          </Button>
        </Grid>
      </Grid>
      <MaterialReactTable
        enableStickyHeader
        enableStickyFooter
        manualPagination
        enableTopToolbar={false}
        enableSorting={false}
        enableColumnActions={false}
        data={grandTotal?.data ?? []}
        rowCount={grandTotal?.total ?? 0}
        onPaginationChange={setPagination}
        columns={analyzeForecastGrandTotal({
          id,
          pageSize: pagination.pageSize,
          pageIndex: pagination.pageIndex,
          viewOnly,
          onStartUpdateQuantity,
          onFinishUpdateQuantity
        })}
        muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
        state={{
          isLoading,
          pagination,
          showAlertBanner: isError,
          showProgressBars: isFetching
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
    </Box>
  )
}

export default GrandTotalTableSection
