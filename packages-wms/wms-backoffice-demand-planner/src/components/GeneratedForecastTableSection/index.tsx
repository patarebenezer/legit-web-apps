/* React Imports */
import React, { useState, useCallback } from 'react'

/* MUI Imports */
import { Grid } from '@mui/material'

/* Third Party Imports */
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { TableSearch } from 'src/components'
import { useGetListGeneratedForecast, usePostAnalyzeFc } from 'src/hooks'
import { demandPlannerHomePageGeneratedTabColumn } from 'src/helpers'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'

const GeneratedForecastTableSection: React.FC = () => {
  /** Hooks */
  const router = useRouter()

  /* States */
  const [loadingId, setLoadingId] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'asc' | 'desc'>('desc')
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
    sortBy,
    search: searchQuery
  })

  /** Mutaions */
  const { mutateAsync: mutationPostAnalyze } = usePostAnalyzeFc()

  /* Functions */
  const handleSearchGeneratedForecast = debounce((value: string) => {
    setSearchQuery(value)
    setPagination(prev => ({ ...prev, pageIndex: 0 }))
  }, 1000)

  const onClickBtnAnlyze = useCallback(
    (generatedId: string, analyzeId: string) => {
      if (analyzeId) {
        router.push(`/wms/demand-planner/analyze/${analyzeId}`)
      } else {
        setLoadingId(generatedId)
        mutationPostAnalyze(
          { id: generatedId },
          {
            onSuccess(data) {
              router.push(`/wms/demand-planner/analyze/${data.analyzeId}`)
              setLoadingId('')
            },
            onError: () => setLoadingId('')
          }
        )
      }
    },
    [mutationPostAnalyze, router]
  )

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
          columns={demandPlannerHomePageGeneratedTabColumn({
            pageSize: pagination.pageSize,
            pageIndex: pagination.pageIndex,
            loadingId,
            onSortButtonClick: () => setSortBy(prev => (prev === 'asc' ? 'desc' : 'asc')),
            onClickBtnAnlyze
          })}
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

export default GeneratedForecastTableSection
