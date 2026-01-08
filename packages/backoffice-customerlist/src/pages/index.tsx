import React, { FC, useCallback, useMemo, SyntheticEvent, useState, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined, Search } from '@mui/icons-material'
import { useGetListTable, useAddCustomerList, useGetListTier, useExportFile } from '../hooks'
import {
  Box,
  Button,
  Card,
  Divider,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
  debounce
} from '@mui/material'
import { ModalAdd } from 'src/components'
import { IListCustomerList } from 'src/types'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { toString, size } from 'lodash'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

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

const MainPage: FC<{}> = () => {
  //query
  const router = useRouter()
  const mutation = useAddCustomerList()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ id: '', menu: 'CUSTOMER_LIST' })
  const ability = useContext(AbilityContext)

  //state
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const { data: dataTier } = useGetListTier()

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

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
        var mobPhone = size(value) > 2 ? value?.replace(/^0+/, '') : ''
        setGlobalFilter(mobPhone.replace(/[-]/g, ''))
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `customer_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dispatch]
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
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', router.pathname) && (
            <>
              <Button
                disabled={mutationExport?.isLoading}
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={handleDropdownOpen}
              >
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
                <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
                  Excel
                </MenuItem>
                <Divider sx={{ mt: 0, mb: 1 }} />
                <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
                  CSV
                </MenuItem>
              </Menu>
            </>
          )}
          {ability?.can('MANAGE', router.pathname) && (
            <Button color='primary' onClick={toggleModalAdd} variant='contained'>
              Add Member
            </Button>
          )}
        </Box>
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
  }, [
    ability,
    router.pathname,
    mutationExport?.isLoading,
    anchorEl,
    toggleModalAdd,
    isDataSearch,
    refetch,
    handleDropdownClose,
    onExportFile
  ])

  const onClickCustomerListDetail = useCallback(
    (row: IListCustomerList) => {
      router.push(`/customer-list/${row.id}`)
    },
    [router]
  )

  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      const vartier = dataTier?.data?.find((x: any) => x?.tierName === val.tierId)
      var region = '+62'
      var mobPhone = region + val?.mobilePhoneNumber?.replace(/^0+/, '')
      try {
        mutation.mutate(
          {
            name: val.name,
            mobilePhoneNumber: mobPhone,
            email: val.email === '' ? null : val.email,
            emailFacebook: val.emailFacebook === '' ? null : val.emailFacebook,
            dob: val.dob === '' ? null : val.dob,
            gender: val.gender === '' ? null : val.gender,
            isBlocked: val.isBlocked === null ? null : toString(val.isBlocked) === 'true',
            reason: val.reason === '' ? null : val.reason,
            tierId: vartier.id
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
                refetch()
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
    [dispatch, mutation, toggleModalAdd, refetch, dataTier]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <MaterialReactTable
            columns={columns(onClickCustomerListDetail)}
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
            positionToolbarAlertBanner='bottom'
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            rowCount={data?.total ?? 0}
            state={{
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
          <Grid item xs={12} md={6}>
            <ModalAdd
              openModal={openModalAdd}
              toggle={toggleModalAdd}
              options={dataTier?.data ?? []}
              fetchingSubmit={fetchingSubmit}
              setFormData={(val: IFormValues) => onSubmitFormData(val)}
            />
          </Grid>
        </Card>
      </>
    )
  }, [
    isLoading,
    data?.data,
    fetchingSubmit,
    isError,
    renderToolbar,
    data?.total,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAdd,
    onClickCustomerListDetail,
    onSubmitFormData,
    dataTier,
    handleChangeSearch,
    handleChangePagination
  ])

  return RenderMain
}

export default MainPage
