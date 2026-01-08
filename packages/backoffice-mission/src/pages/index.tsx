import { FC, useMemo, useState, useCallback, useContext } from 'react'
import columns from './column'
import { useRouter } from 'next/router'
import { IListMission, IPropsMission, IPropsTask } from '../types'
import * as Utils from '@backoffice/utils'
import { ModalDuplicate } from 'src/components'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { Refresh, FileUploadOutlined, Search } from '@mui/icons-material'
import {
  useGetListTable,
  useExportFile,
  useGetDetailMission,
  useMutationGetDetailTask,
  useAddTask,
  useAddMission
} from '../hook'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import {
  Box,
  Button,
  Card,
  MenuItem,
  Tooltip,
  IconButton,
  Menu,
  Divider,
  debounce,
  TextField,
  Grid
} from '@mui/material'

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const mutationAddTask = useAddTask()
  const mutationAddMission = useAddMission()
  const mutationExport = useExportFile({ missionID: '' })
  const mutationGetDetailTask = useMutationGetDetailTask()

  //FETCHING DETAIL MISSION SELECTED
  const [missionSelected, setMissionSelected] = useState<string>('')
  const { data: detailMission } = useGetDetailMission({ missionID: missionSelected })

  //FETCHING LIST MISSION
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const { data, isError, isFetching, isLoading, refetch } = useGetListTable({
    globalFilter: isDataSearchGo,
    pagination
  })

  //STATE
  const [isLoadingDuplicate, setIsLoadingDuplicate] = useState<boolean>(false)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [isModalDuplicateOpen, setIsOpenModalDuplicate] = useState<boolean>(false)

  //FUNCTIONS
  const toggleModalDuplicate = useCallback(() => {
    setIsOpenModalDuplicate(prev => (isLoadingDuplicate ? prev : !prev))
  }, [isLoadingDuplicate])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onClickMissionDetail = useCallback(
    (row: IListMission) => {
      router.push(`/mission/detail/${row?.id}/${row?.status}`)
    },
    [router]
  )

  const onClickDuplicateMission = useCallback(
    (row: IListMission) => {
      setMissionSelected(row.id)
      toggleModalDuplicate()
    },
    [toggleModalDuplicate]
  )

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

  //RECURSIVE FN CREATE DUPLICATE MISSION
  const onCreateTask = useCallback(
    (dataMission: IPropsMission, dataTask: IPropsTask, tasksIdCreated: string[], currentIndex: number) => {
      mutationAddTask.mutate(dataTask, {
        onSuccess(data: any) {
          tasksIdCreated = [...tasksIdCreated, data?.data?.id]
          if (data) return onSubmitDuplicateMission(dataMission, tasksIdCreated, ++currentIndex)
        }
      })
    },
    [mutationAddTask]
  )

  const onGetDetailTask = useCallback(
    (dataMission: IPropsMission, tasksIdCreated: string[], currentIndex: number) => {
      mutationGetDetailTask.mutate(
        {
          tasksId: dataMission?.tasks[currentIndex]?.id
        },
        {
          onSuccess(data: any) {
            if (data) return onCreateTask(dataMission, data?.data, tasksIdCreated, currentIndex)
          }
        }
      )
    },
    [mutationGetDetailTask, onCreateTask]
  )

  const onSubmitDuplicateMission = useCallback(
    (dataMission: IPropsMission, tasksIdCreated: string[], newIndex: number) => {
      setIsLoadingDuplicate(true)
      let currentIndex: number = newIndex
      if (dataMission.tasks.length > currentIndex) return onGetDetailTask(dataMission, tasksIdCreated, currentIndex)
      setIsLoadingDuplicate(false)

      mutationAddMission.mutate(
        {
          ...dataMission,
          missionName: `Copy Of ${dataMission.missionName}`,
          taskIds: tasksIdCreated,
          status: 'DRAFT',
          notifications: dataMission.notifications?.map((e: any) => ({ ...e, id: null }))
        },
        {
          onSuccess() {
            toggleModalDuplicate()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Duplicate Mission'
              })
            )
          }
        }
      )
    },
    [dispatch, mutationAddMission, onGetDetailTask, toggleModalDuplicate]
  )
  //END RECURSIVE FN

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
              const fileName = `mission_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
                onClick={(e: React.SyntheticEvent) => setAnchorEl(e.currentTarget)}
              >
                Export
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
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
            <Button
              color='primary'
              onClick={() => {
                router.push(`/mission/add`)
              }}
              variant='contained'
            >
              Add Mission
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
                setIsDataSearchGo(isDataSearch?.toLowerCase())
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [ability, router, mutationExport?.isLoading, anchorEl, isDataSearch, refetch, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <MaterialReactTable
          columns={columns(onClickMissionDetail, onClickDuplicateMission)}
          data={data?.data ?? []} //data is undefined on first render
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { duplicate: ability?.can('MANAGE', router.pathname) }
          }}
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
          onGlobalFilterChange={handleChangeSearch}
          onPaginationChange={handleChangePagination}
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
            showProgressBars: isFetching
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
        />
        <ModalDuplicate
          openModal={isModalDuplicateOpen}
          toggle={toggleModalDuplicate}
          isLoading={isLoadingDuplicate}
          onSubmitDuplicate={() => onSubmitDuplicateMission(detailMission?.data, [], 0)}
        />
      </Card>
    )
  }, [
    onClickMissionDetail,
    onClickDuplicateMission,
    data?.data,
    data?.total,
    ability,
    router.pathname,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    isModalDuplicateOpen,
    toggleModalDuplicate,
    isLoadingDuplicate,
    onSubmitDuplicateMission,
    detailMission?.data
  ])

  return RenderMain
}

export default MainPage
