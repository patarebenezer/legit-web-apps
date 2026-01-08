import React, { FC, useCallback, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { toString, head } from 'lodash'

import { ModalAutoMatching } from '../components'
import { useGetListTable, useAutoMatching } from '../hooks'
import { Button, Card, CardHeader, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import { useAppDispatch } from 'esbfinance/src/hooks/useStore'
import * as Utils from '@esbfinance/utils'
import * as utils from '@esbfinance/utils'
import moment from 'moment'
import NProgress from 'nprogress'

type IFormValues = {
  username: string
  userfullname: string
  useremail: string
  dept_code: string
  trans_dateFrom: string
  trans_dateTo: string
  toleranceValue: number
}

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutationAutoMatching = useAutoMatching()
  const dispatch = useAppDispatch()
  const { register, setValue } = useForm<any>({})

  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)

  const toggleModalAutoMatching = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
  const yyyy = today.getFullYear()
  const dataNow = yyyy + '-' + mm + '-' + dd

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [uploadFrom, setUploadFrom] = useState<string>(dataNow)
  const [uploadTo, setUploadTo] = useState<string>(dataNow)
  const [uploadFromTemp, setUploadFromTemp] = useState<string>(dataNow)
  const [uploadToTemp, setUploadToTemp] = useState<string>(dataNow)
  const [aggregatorSelectedTemp, setAggregatorTemp] = useState<number>(1)
  const [aggregatorSelected, setAggregator] = useState<number>(1)
  const [globalFilter, setGlobalFilter] = useState<string>('')

  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListTable({
    uploadFrom,
    uploadTo,
    aggregatorSelected,
    mappingStatus: [0, 1, 2],
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const actionGetData = () => {
    setUploadFrom(uploadFromTemp)
    setUploadTo(uploadToTemp)
    setAggregator(aggregatorSelectedTemp)
  }

  //event submit data
  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      try {
        mutationAutoMatching.mutate(
          {
            ...val
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAutoMatching()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Auto Matching'
                  })
                )
                setUploadFrom(val?.trans_dateFrom.split('T')[0])
                setUploadTo(val?.trans_dateTo.split('T')[0])
                setValue('startDate', val?.trans_dateFrom.split('T')[0])
                setValue('endDate', val?.trans_dateTo.split('T')[0])
                refetch()
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutationAutoMatching, toggleModalAutoMatching, refetch, setUploadFrom, setUploadTo]
  )

  const exportExcel = () => {
    // Format penamaan file di page generate
    // ESB_Mapping_[Aggregator][Sales Date ddMMyyyy-ddMMyyyy][timestamp].xlsx
    // contoh: ESB_Mapping_OVO_04102022-04102022_timestamp.xlsx

    if (aggregatorSelected !== undefined && uploadFrom !== '' && uploadTo !== '') {
      NProgress.start()
      const startDate = moment(uploadFrom).format('DDMMYYYY')
      const endtDate = moment(uploadTo).format('DDMMYYYY')
      const aggregatorName =
        Number(aggregatorSelected) === 1 ? 'OVO' : Number(aggregatorSelected) === 2 ? 'GOPAY' : 'SHOPEEFOOD'
      const fileName = `ESB_Mapping_${aggregatorName}_${startDate}-${endtDate}_${new Date().getTime()}.xlsx`
      const filterMapping = toString(head(columnFilters.filter(x => x.id === 'mapping_status_name'))?.value)

      const params = {
        mappingStatus: filterMapping != '' ? filterMapping : [0, 1, 2],
        trans_DateFrom: uploadFrom,
        trans_DateTo: uploadTo,
        aggregatorType: Number(aggregatorSelected)
      }
      utils.HttpClient.get(`/api/MappingSettlement/download`, { params, responseType: 'blob' })
        .then(response => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          NProgress.done()
        })
        .catch(err => {
          NProgress.done()
          console.log('error>>generateExcel', err)
        })
    }
  }

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={5} style={{ padding: '10px' }}>
        <Grid item xs={6}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Button
                fullWidth
                color='secondary'
                onClick={() => {
                  router.push(`/mapping-settlement/manual`)
                }}
                variant='contained'
              >
                Manual Mapping
              </Button>
            </Grid>
            <Grid item xs={6}>
              <Button color='success' onClick={toggleModalAutoMatching} variant='contained'>
                Auto Matching
              </Button>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={6}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                id='date'
                label='Trans From'
                type='date'
                size='small'
                defaultValue={uploadFrom}
                fullWidth
                sx={{ mb: 2 }}
                InputLabelProps={{
                  shrink: true
                }}
                {...register('startDate', {})}
                onChange={e => {
                  setUploadFromTemp(e.target.value)
                }}
                color='primary'
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                id='date'
                label='Trans To'
                type='date'
                size='small'
                defaultValue={uploadTo}
                fullWidth
                InputLabelProps={{
                  shrink: true
                }}
                {...register('endDate', {})}
                onChange={e => {
                  setUploadToTemp(e.target.value)
                }}
                color='primary'
              />
            </Grid>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel id='demo-simple-select-label'>Select Aggregator</InputLabel>
                <Select
                  defaultValue={aggregatorSelected}
                  size='small'
                  label='Select Aggregator'
                  onChange={e => {
                    setAggregatorTemp(Number(e.target.value))
                  }}
                >
                  <MenuItem value={1}>OVO</MenuItem>
                  <MenuItem value={2}>GOPAY</MenuItem>
                  <MenuItem value={3}>SHOPEEFOOD</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={2}>
              <Button color='primary' onClick={() => actionGetData()} variant='contained' fullWidth>
                Go
              </Button>
            </Grid>
            <Grid item xs={3}>
              <Button color='error' fullWidth onClick={exportExcel} variant='contained'>
                Export
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    )
  }, [refetch, toggleModalAutoMatching, actionGetData, exportExcel])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Table List Mapping Settlement' />

          <MaterialReactTable
            columns={columns(data, toString(head(columnFilters.filter(x => x.id === 'mapping_status_name'))?.value))}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            // manualSorting
            enableStickyHeader
            enableStickyFooter
            // enableRowNumbers
            // enableFilters={false}
            enableGlobalFilter={false}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 ? '#ebebf4' : '',
                cursor: 'pointer'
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
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalRows ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />

          <ModalAutoMatching
            openModal={openModalAdd}
            toggle={toggleModalAutoMatching}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />
        </Card>
      </>
    )
  }, [
    isLoading,
    data?.data,
    data?.totalRows,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAutoMatching,
    // listGroup?.data,
    openModalEdit,
    toggleModalEdit,
    // dataSelected,
    // dataDetailBrand?.data,
    onSubmitFormData
  ])

  return RenderMain
}

export default MainPage
