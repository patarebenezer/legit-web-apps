import { useMemo, useState } from 'react'
import moment from 'moment'
import { useGetAllHistory } from 'src/hook'
import type { PaginationState } from '@tanstack/react-table'
import { Box, Dialog, DialogActions, DialogContent, DialogTitle, Typography, Button } from '@mui/material'
import MaterialReactTable, { MRT_ColumnDef } from 'material-react-table'

interface IProps {
  openModal: boolean
  toggle?: () => void
  userSelected: any
  missionId: string
}

type IListHistory = {
  date: string
  missionStatus: string
  step: number
  totalStep: number
  taskName: string
  billNum: string
  brandName: string
  outletName: string
}

export function ModalHistory(props: IProps) {
  const { openModal, toggle, userSelected, missionId } = props

  //state
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const { data, isError, isLoading, isFetching } = useGetAllHistory({
    globalFilter,
    pagination,
    userId: userSelected?.userId,
    missionId
  })

  const columns = useMemo<MRT_ColumnDef<IListHistory>[]>(
    () => [
      {
        accessorKey: 'date',
        header: 'Date',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) =>
          cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>
      },
      {
        accessorKey: 'missionStatus',
        header: 'Mission Status',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) => (
          <Box
            sx={{
              backgroundColor:
                cell.getValue<string>() === 'COMPLETED'
                  ? '#eefbe5'
                  : cell.getValue<string>() === 'EXPIRED'
                  ? '#ffeae9'
                  : '#f3eada',
              borderRadius: '16px',
              color:
                cell.getValue<string>() === 'COMPLETED'
                  ? '#72e128'
                  : cell.getValue<string>() === 'EXPIRED'
                  ? '#ff4d49'
                  : '#fdb528',
              maxWidth: '11ch',
              p: '0.25rem',
              textAlign: 'center',
              alignItems: 'center'
            }}
          >
            {cell.getValue<string>() === 'COMPLETED' ? (
              <span>Completed</span>
            ) : cell.getValue<string>() === 'EXPIRED' ? (
              <span>Expired</span>
            ) : cell.getValue<string>() === 'IN PROGRESS' ? (
              <span>In Progress</span>
            ) : (
              <span>-</span>
            )}
          </Box>
        )
      },
      {
        accessorFn: row => `${row.step}/${row.totalStep}`,
        header: 'Step',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
      },
      {
        accessorKey: 'taskName',
        header: 'Last Completed Task',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
      },
      {
        accessorKey: 'billNum',
        header: 'Bill Number',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
      },
      {
        accessorKey: 'brandName',
        header: 'Brand',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
      },
      {
        accessorKey: 'outletName',
        header: 'Outlet ',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
      }
    ],
    []
  )

  const renderMain = useMemo(() => {
    return (
      <Dialog
        open={openModal}
        onClose={toggle}
        sx={{
          '& .MuiDialog-container': {
            '& .MuiPaper-root': {
              width: '100%',
              maxWidth: '1500px' // Set your width here
            }
          }
        }}
      >
        <DialogTitle>
          <Typography variant='h5' component='span' sx={{ mb: 2 }}>
            {`Progress Detail ${userSelected?.memberCode}`}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <MaterialReactTable
            columns={columns}
            data={data?.data ?? []}
            renderTopToolbar={false}
            enableTopToolbar={false}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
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
            onPaginationChange={setPagination}
            positionToolbarAlertBanner='bottom'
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
        </DialogContent>
        <DialogActions sx={{ display: 'flex', justifyContent: 'end' }}>
          <Box>
            <Button size='large' color='primary' variant='contained' onClick={toggle}>
              Close
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    )
  }, [
    openModal,
    toggle,
    userSelected?.memberCode,
    columns,
    data?.data,
    data?.total,
    isError,
    globalFilter,
    isLoading,
    pagination,
    isFetching
  ])

  return renderMain
}

export default ModalHistory
