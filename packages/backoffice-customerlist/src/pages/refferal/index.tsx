import React, { useCallback, useMemo, SyntheticEvent, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useGetListTable, useAddCustomerList } from '../../hooks'
import { Box, Button, Divider, IconButton, Menu, MenuItem, Tooltip, debounce } from '@mui/material'
import { IListCustomerList } from 'src/types'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { toString } from 'lodash'

type IFormValues = {
  name: string | null
  mobilePhoneNumber: string | null
  email: string | null
  emailFacebook: string | null
  dob: string | null
  gender: string | null
  isBlocked?: boolean | null
  reason?: string | null
  tierId: string | null
}
type IProps = {
  id: string
}

export function RefferalCustomer(props: IProps) {
  const { id } = props
  const router = useRouter()
  const mutation = useAddCustomerList()
  const dispatch = useAppDispatch()
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])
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
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  // const { data: dataTable } = useGetListTable();
  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  //event submit data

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
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        <Button color='secondary' startIcon={<FileUploadOutlined />} variant='outlined' onClick={handleDropdownOpen}>
          Export
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => handleDropdownClose()}
          sx={{ '& .MuiMenu-paper': { width: 230 } }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem sx={{ py: 2 }}>Excel</MenuItem>
          <Divider sx={{ mt: 0, mb: 1 }} />
          <MenuItem sx={{ py: 2 }}>CSV</MenuItem>
        </Menu>
      </Box>
    )
  }, [anchorEl, handleDropdownClose, refetch])

  const onClickCustomerListDetail = useCallback(
    (row: IListCustomerList) => {
      router.push(`/customer-list/${row.id}`)
    },
    [router]
  )

  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      try {
        mutation.mutate(
          {
            name: val.name,
            mobilePhoneNumber: val.mobilePhoneNumber,
            email: val.email,
            emailFacebook: val.emailFacebook,
            dob: val.dob,
            gender: val.gender,
            isBlocked: toString(val.isBlocked) === 'true',
            reason: val.reason,
            tierId: val.tierId
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Member'
                  })
                )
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
    [dispatch, mutation, toggleModalAdd]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <Box sx={{ mt: '16px' }}>
          <MaterialReactTable
            columns={columns(onClickCustomerListDetail)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: '#FFFFFF',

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
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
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
          />
        </Box>
      </>
    )
  }, [
    isLoading,
    data?.data,
    isError,
    renderToolbar,
    columnFilters,
    data?.total,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    onClickCustomerListDetail,
    handleChangeSearch,
    handleChangePagination
  ])

  return RenderMain
}

export default RefferalCustomer
