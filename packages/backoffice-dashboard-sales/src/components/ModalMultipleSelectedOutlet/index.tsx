import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
  Typography
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { ColumnsMultipleSelectedOutlet } from '..'
import type { SortingState } from '@tanstack/react-table'
import { IListOutlet } from 'src/types'
import { Refresh } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataOutlet: IListOutlet[]
  selectedFilterIds: IListOutlet[]
  selectedFilterIdsOutletName: IListOutlet[]
  setSelectedFilterIds: (_key: IListOutlet[]) => void
  setSelectedFilterIdsOutletName: (_key: IListOutlet[]) => void
  isError?: boolean
  isLoading?: boolean
  isFetching?: boolean
  globalFilter?: string
  setGlobalFilter?: (_key: string) => void
  dataRow: any
  pagination: any
  setPagination: any
  refetch: () => void
}

export function ModalMultipleSelectedOutlet(props: IProps) {
  const {
    openModal,
    toggle,
    dataOutlet,
    selectedFilterIds,
    selectedFilterIdsOutletName,
    setSelectedFilterIds,
    setSelectedFilterIdsOutletName,
    isError,
    isLoading,
    isFetching,
    globalFilter,
    setGlobalFilter,
    dataRow,
    pagination,
    setPagination,
    refetch
  } = props

  /* States */
  const [newData, setNewData] = useState<IListOutlet[]>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [isSelectionMade, setIsSelectionMade] = useState<boolean>(false)
  const [isOpen, setIsOpen] = useState<boolean>(false)

  const initialPagination = useMemo(
    () => ({
      pageIndex: 0,
      pageSize: 500
    }),
    []
  )

  /* Function */
  const onSelectedAll = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.checked) {
        const tempSelectedProductRecipeIds: IListOutlet[] = []

        dataOutlet.forEach((out: IListOutlet) => {
          tempSelectedProductRecipeIds.push({
            outletId: out.outletId,
            outletName: out.outletName
          })
        })

        setSelectedFilterIds(tempSelectedProductRecipeIds)
      } else {
        setSelectedFilterIds([])
      }
    },
    [dataOutlet, setSelectedFilterIds]
  )

  const onCheckSelected = useCallback(
    (row: IListOutlet, event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
        setSelectedFilterIds([...selectedFilterIds, { outletId: row.outletId, outletName: row.outletName }])
      } else {
        setSelectedFilterIds(selectedFilterIds.filter(outs => outs.outletId !== parseInt(event.target.value, 10)))
      }
    },
    [selectedFilterIds, setSelectedFilterIds]
  )

  const handleChangePagination = useCallback(
    (value: any) => {
      setPagination(value)
    },
    [setPagination]
  )

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (!value) {
        setPagination(pagination)
      } else {
        setPagination({
          pageIndex: 0,
          pageSize: pagination.pageSize
        })
      }
      if (setGlobalFilter) {
        setGlobalFilter(value)
      }
    },
    [pagination, setGlobalFilter, setPagination]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
      </Box>
    )
  }, [refetch])

  const handleCloseModal = useCallback(() => {
    if (!isSelectionMade) {
      setSelectedFilterIds(selectedFilterIdsOutletName)
      setIsSelectionMade(false)
      toggle?.()
      if (setGlobalFilter) {
        setGlobalFilter('')
      }
    }
    if (isSelectionMade) {
      setIsSelectionMade(true)
      toggle?.()
      if (setGlobalFilter) {
        setGlobalFilter('')
      }
    }
    setPagination({ ...initialPagination })
  }, [
    initialPagination,
    isSelectionMade,
    selectedFilterIdsOutletName,
    setGlobalFilter,
    setPagination,
    setSelectedFilterIds,
    toggle
  ])

  /* Effect */
  useEffect(() => {
    const outlet: IListOutlet[] = []
    for (const key in dataOutlet) {
      outlet.push({
        outletId: dataOutlet[key]?.outletId,
        outletName: dataOutlet[key]?.outletName
      })
    }
    setNewData(outlet)
    setIsOpen(openModal)
  }, [dataOutlet, openModal])

  useEffect(() => {
    if (isOpen) {
      setPagination({ ...initialPagination })
    }
  }, [openModal, initialPagination, setPagination, isOpen])

  const RenderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={handleCloseModal} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h6' component='span' sx={{ mb: 2 }}>
            Select Outlet
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Card>
            <MaterialReactTable
              columns={ColumnsMultipleSelectedOutlet(
                selectedFilterIds,
                onSelectedAll,
                onCheckSelected,
                pagination.pageIndex,
                pagination.pageSize,
                newData || []
              )}
              data={newData}
              rowNumberMode='static'
              initialState={{ showColumnFilters: true, density: 'compact' }}
              manualFiltering
              manualPagination
              enableSorting={false}
              enablePagination={false}
              enableColumnActions={false}
              enableBottomToolbar={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableHiding={false}
              manualSorting
              enableStickyHeader
              enableStickyFooter
              onPaginationChange={handleChangePagination}
              onGlobalFilterChange={handleChangeSearch}
              renderTopToolbarCustomActions={renderToolbar}
              onSortingChange={setSorting}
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
              positionToolbarAlertBanner='bottom'
              rowCount={dataRow?.totalData ?? 0}
              state={{
                globalFilter,
                isLoading,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                pagination,
                sorting
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
          </Card>
        </DialogContent>
        <DialogActions sx={{ display: 'flex', justifyContent: 'start' }}>
          <Button
            size='large'
            color='primary'
            variant='contained'
            onClick={() => {
              setSelectedFilterIdsOutletName(selectedFilterIds)
              if (toggle) {
                if (setGlobalFilter) {
                  setGlobalFilter('')
                }
                toggle()
              }
            }}
          >
            Select
          </Button>
        </DialogActions>
      </Dialog>
    )
  }, [
    dataRow?.totalData,
    globalFilter,
    handleChangePagination,
    handleChangeSearch,
    handleCloseModal,
    isError,
    isFetching,
    isLoading,
    newData,
    onCheckSelected,
    onSelectedAll,
    openModal,
    pagination,
    renderToolbar,
    selectedFilterIds,
    setGlobalFilter,
    setSelectedFilterIdsOutletName,
    sorting,
    toggle
  ])
  return RenderMain
}

export default ModalMultipleSelectedOutlet
