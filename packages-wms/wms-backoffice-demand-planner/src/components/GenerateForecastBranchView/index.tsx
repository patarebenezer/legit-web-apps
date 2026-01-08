/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Box, Button, CardActions, Grid } from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { Download } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { useForm, FormProvider } from 'react-hook-form'
import MaterialReactTable from 'material-react-table'

/** Custom Components */
import {
  usePostSaveResult,
  usePostAnalyzeFc,
  useGetAllBranchFcResult,
  useGetListForecastResultByBranch,
  useGetExportData
} from 'src/hooks'
import { FilterDialog, GenerateForecastDonutChart, TableSearch } from 'src/components'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { generateForecastByBranch } from 'src/helpers'

/* Type Imports */
import type { IProps } from './types'
import type { PaginationState } from '@tanstack/react-table'
import { IFormGRFC, TypeFilterMoal } from 'src/types'

const GenerateForecastBranchView: React.FC<IProps> = props => {
  const { data, generatedId, startWeekDate, endWeekDate, isInActivePeriod, refetch } = props

  /* States */
  const [searchMenuQuery, setSearchMenuQuery] = useState('')
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [optionFilter, setOptionFilter] = useState<TypeFilterMoal[]>([])

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* Variables */
  const status = data?.data.status || ''
  const isProcessed = ['READY_TO_ANALYZED', 'ANALYZED'].includes(status)

  /** Stores */
  const useFormMethods = useForm<IFormGRFC>({
    mode: 'all',
    reValidateMode: 'onChange',
    defaultValues: { filterModal: [] }
  })

  const { setValue } = useFormMethods

  /** Queries */
  const forecastResultListByBranch = useGetListForecastResultByBranch({
    id: generatedId,
    pagination,
    search: searchMenuQuery,
    brandList: optionFilter,
    startWeekDate,
    endWeekDate
  })

  const { data: resFcResultByBranch, isFetching: isFetchDataByBranch, isError, isLoading } = forecastResultListByBranch

  const getAllBranchFilter = useGetAllBranchFcResult({ id: generatedId })
  const { data: resBranchFilter, isSuccess: isSuccessBranchFilter } = getAllBranchFilter

  /** Mutations */
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData({
    id: generatedId,
    pagination,
    search: searchMenuQuery,
    brandList: optionFilter,
    startWeekDate,
    endWeekDate
  })

  const { mutateAsync: mutationSaveResult, isLoading: isLoadingSaveResult } = usePostSaveResult()
  const { mutateAsync: mutationPostAnalyze, isLoading: isLoadingAnalyzeFc } = usePostAnalyzeFc()

  /** Side Effects */
  useEffect(() => {
    if (isSuccessBranchFilter) {
      const format = resBranchFilter?.data?.map(el => ({
        label: el,
        value: false
      }))
      setValue('filterModal', format)
    }
  }, [isSuccessBranchFilter, resBranchFilter?.data, setValue])

  /** Functions */
  const handleSearchMenu = debounce(setSearchMenuQuery, 1000)

  const onSubmitResult = useCallback(() => {
    const payload = {
      id: generatedId,
      status: 'READY_TO_ANALYZED',
      adjustments: []
    }
    mutationSaveResult(
      { ...payload },
      {
        onSuccess(data) {
          if (data) {
            refetch()
          }
        }
      }
    )
  }, [generatedId, mutationSaveResult, refetch])

  const handleExportTableList = useCallback(() => {
    mutationExport(undefined, {
      onSuccess: data => {
        const fileName = `DEMAND_PLANNER_${dayjs().format('YYYY-MM-DD')}.xls`
        const url = window.URL.createObjectURL(new Blob([data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        link.remove()
      },
      onError: err =>
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: err.message
          })
        )
    })
  }, [dispatch, mutationExport])

  const onClickAnalyzeForecast = useCallback(() => {
    mutationPostAnalyze(
      { id: generatedId },
      {
        onSuccess(data) {
          router.push(`/wms/demand-planner/analyze/${data.analyzeId}`)
        }
      }
    )
  }, [generatedId, mutationPostAnalyze, router])

  return (
    <React.Fragment>
      <Grid container spacing={5}>
        <Grid item xs={12}>
          <GenerateForecastDonutChart data={resFcResultByBranch?.branch || []} />
        </Grid>
      </Grid>
      <Grid item xs={12}>
        <Box sx={{ border: '1px solid #CBD5E1', borderRadius: '16px', overflow: 'hidden' }}>
          <Grid container spacing={5} sx={{ p: 5, alignItems: 'center' }}>
            <Grid item xs={12} md>
              <TableSearch onValueChange={handleSearchMenu} onClear={() => setSearchMenuQuery('')} />
            </Grid>
            <Grid item xs={12} md='auto'>
              <Button fullWidth size='large' variant='outlined' onClick={() => setIsFilterModalOpen(true)}>
                Filter
              </Button>
            </Grid>
          </Grid>
          <MaterialReactTable
            manualPagination
            enableStickyFooter
            enableStickyHeader
            enableSorting={false}
            enableTopToolbar={false}
            enableColumnActions={false}
            onPaginationChange={setPagination}
            rowCount={resFcResultByBranch?.total ?? 0}
            initialState={{ density: 'compact' }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            state={{
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetchDataByBranch
            }}
            columns={generateForecastByBranch({
              branchs: resFcResultByBranch?.data?.[0]?.branch || [],
              pageSize: pagination.pageSize,
              pageIndex: pagination.pageIndex
            })}
            data={
              resFcResultByBranch?.data.map(data => {
                const { branch: branchs } = data
                const result: Record<string, string | number> = {
                  itemCode: data.itemCode,
                  itemName: data.itemName
                }
                branchs.forEach(branch => (result[branch.branchName] = branch.adjustForecast))

                return result
              }) ?? []
            }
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
      </Grid>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Grid container spacing={5}>
          <Grid item xs={12} md={4}>
            <LoadingButton
              fullWidth
              variant='contained'
              disabled={isProcessed}
              onClick={() => onSubmitResult()}
              loading={isLoadingSaveResult}
            >
              Save Result
            </LoadingButton>
          </Grid>
          <Grid item xs={12} md={4}>
            <LoadingButton
              fullWidth
              variant='outlined'
              loading={loadingExportData}
              color='secondary'
              disabled={!isProcessed}
              onClick={handleExportTableList}
              startIcon={<Download />}
            >
              Export XLS
            </LoadingButton>
          </Grid>
          <Grid item xs={12} md={4}>
            <LoadingButton
              fullWidth
              loading={isLoadingAnalyzeFc}
              variant='contained'
              disabled={!isProcessed || !isInActivePeriod}
              onClick={onClickAnalyzeForecast}
            >
              Analyze Forecast
            </LoadingButton>
          </Grid>
        </Grid>
      </CardActions>
      <FormProvider {...useFormMethods}>
        <FilterDialog
          open={isFilterModalOpen}
          onClose={() => setIsFilterModalOpen(false)}
          onSubmit={(formValues: IFormGRFC) => {
            setOptionFilter(formValues.filterModal)
            setIsFilterModalOpen(false)
          }}
        />
      </FormProvider>
    </React.Fragment>
  )
}

export default GenerateForecastBranchView
