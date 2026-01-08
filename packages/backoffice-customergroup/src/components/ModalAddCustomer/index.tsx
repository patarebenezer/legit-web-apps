import React, { useMemo, useState, useCallback, useEffect } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useGetListTableCustomerList, useAddCustomer } from '../../hooks'
import { RowSelectionState } from '@tanstack/react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IPropsAddCustomer } from 'src/types'
import { useForm } from 'react-hook-form'
import { debounce } from '@mui/material'
import { size } from 'lodash'
import { Search } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle: () => void | undefined
  tagId: string
  setFetchingAddCustomer: (_fetchingAddCustomer: boolean) => void
  refetchGenerate: any
  refetchUpload: any
  refetch: any
}

export function ModalAddCustomer(props: IProps) {
  const { openModal, toggle, tagId, setFetchingAddCustomer, refetchGenerate, refetchUpload, refetch } = props
  const dispatch = useAppDispatch()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const mutation = useAddCustomer()

  const { handleSubmit } = useForm<IPropsAddCustomer>()
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const dataTable = useGetListTableCustomerList({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  useEffect(() => {
    if (openModal) {
      setRowSelection({})
      setGlobalFilter('')
      setColumnFilters([])
      setSorting([])
      setPagination({
        pageIndex: 0,
        pageSize: 10
      })
      setCachePagination({
        pageIndex: 0,
        pageSize: 10
      })
    }
  }, [openModal])

  useEffect(() => {
    setFetchingAddCustomer(mutation?.isLoading)
  }, [mutation, setFetchingAddCustomer])

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        if (size(value) > 5 && size(value) <= 30) {
          var mobPhone = value?.replace(/^0+/, '')
          setGlobalFilter(mobPhone.replace(/[-]/g, ''))
        } else if (size(value) > 30) {
          debouncedResults(() => {
            setGlobalFilter('')
          })
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Member Not Found'
            })
          )
        } else {
          debouncedResults(() => {
            setGlobalFilter('')
          })
        }
      })
    },
    [debouncedResults, cachePagination, dispatch]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onSubmit = useCallback(
    (val: IPropsAddCustomer) => {
      try {
        mutation.mutate(
          {
            tagId: tagId,
            userIds: Object.keys(rowSelection)
          },
          {
            onSuccess(data) {
              if (data) {
                refetchGenerate()
                refetchUpload()
                refetch()
                toggle()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Customer'
                  })
                )
                setRowSelection({})
                setGlobalFilter('')
                setColumnFilters([])
                setSorting([])
                setPagination({
                  pageIndex: 0,
                  pageSize: 10
                })
                setCachePagination({
                  pageIndex: 0,
                  pageSize: 10
                })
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
    [dispatch, mutation, toggle, rowSelection, tagId, refetchGenerate, refetchUpload, refetch]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          gap: '2rem',
          p: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}></Box>
        <Grid item xs={12} md={3}></Grid>
        <Grid item xs={12} md={3}>
          <Box display='flex' alignItems='center' gap='1rem'>
            <TextField
              size='small'
              className='form-control'
              label='Search'
              fullWidth
              id='outlined-search'
              placeholder='Enter Search'
              onChange={e => {
                setIsDataSearch(e?.target?.value)
                if (!e?.target?.value) {
                  setIsDataSearchGo('')
                }
              }}
              value={isDataSearch}
            />
            <Button
              color='primary'
              sx={{ w: '40px', h: '40px' }}
              onClick={() => {
                setIsDataSearchGo(isDataSearch?.replace(/^0+/, '').replace(/[-]/g, ''))
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [isDataSearch])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xl'>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Customer List
            </Typography>
            <Typography variant='body2'>Please fill in the data correctly</Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <MaterialReactTable
                  columns={columns()}
                  data={data?.data ?? []} //data is undefined on first render
                  enableRowNumbers
                  rowNumberMode='static'
                  initialState={{ showColumnFilters: false, density: 'compact' }}
                  manualPagination
                  enableSorting={false}
                  manualSorting
                  enableStickyHeader
                  enableStickyFooter
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF'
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
                  renderTopToolbarCustomActions={renderToolbar}
                  onGlobalFilterChange={handleChangeSearch}
                  onPaginationChange={handleChangePagination}
                  onSortingChange={setSorting}
                  enableHiding={false}
                  enableDensityToggle={false}
                  enableFullScreenToggle={false}
                  enableGlobalFilter={false}
                  positionToolbarAlertBanner='bottom'
                  rowCount={data?.total ?? 0}
                  enableRowSelection
                  getRowId={row => row.id} //give each row a more useful id
                  onRowSelectionChange={setRowSelection} //connect internal row selection state to your own
                  state={{
                    globalFilter,
                    isLoading,
                    pagination,
                    showAlertBanner: isError,
                    showProgressBars: isFetching,
                    sorting,
                    rowSelection
                  }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <Button
                color='primary'
                type='submit'
                variant='contained'
                onClick={handleSubmit(values => onSubmit(values))}
              >
                Submit
              </Button>
              <Button onClick={toggle}>Close</Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [
    openModal,
    toggle,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    handleSubmit,
    onSubmit
  ])

  return renderMain
}

export default ModalAddCustomer
