import { useMemo, useState, useCallback, useContext } from 'react'
import { Box, Card, CardHeader, Tooltip, IconButton, Button, Menu, MenuItem, Divider, debounce } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnHistory'
import { useRouter } from 'next/router'
import { useGetListHistory, useGetDetailMission, useExportFile } from '../hook'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IListHistory } from 'src/types'
import { ModalHistory } from 'src/components'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  missionID: string
}

export function History(props: IProps) {
  const { missionID } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ missionID })
  const { data: dataDetailMission } = useGetDetailMission({ missionID })
  const ability = useContext(AbilityContext)

  //FETCH LIST HISTORY
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const { data, isError, isFetching, isLoading, refetch } = useGetListHistory({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    missionID
  })

  //STATE
  const [openModalHistroy, setOpenModalHistory] = useState<boolean>(false)
  const [userSelected, setUserSelected] = useState<any>()
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

  //FUNCTIONS
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const toggleModalHistory = () => {
    setOpenModalHistory((prev: boolean) => !prev)
  }

  const onClickDetail = useCallback((row: IListHistory) => {
    toggleModalHistory()
    setUserSelected(row)
  }, [])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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
    [cachePagination, debouncedResults]
  )

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          type: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `${dataDetailMission?.data?.missionName}_voucher_history.${
                type === 'CSV' ? 'csv' : 'xlsx'
              }`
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
    [
      mutationExport,
      pagination.pageSize,
      pagination.pageIndex,
      globalFilter,
      dataDetailMission?.data?.missionName,
      dispatch
    ]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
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
      </Box>
    )
  }, [ability, router.pathname, mutationExport?.isLoading, anchorEl, refetch, handleDropdownClose, onExportFile])

  const RenderTable = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='History' />
          <MaterialReactTable
            columns={columns(onClickDetail)}
            data={data?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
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
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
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
        </Card>
        <ModalHistory
          openModal={openModalHistroy}
          toggle={toggleModalHistory}
          userSelected={userSelected}
          missionId={missionID}
        />
      </>
    )
  }, [
    onClickDetail,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    openModalHistroy,
    userSelected,
    missionID
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderTable}</>
  }, [RenderTable])
  return RenderMain
}

export default History
