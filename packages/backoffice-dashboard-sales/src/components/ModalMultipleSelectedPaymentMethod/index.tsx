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
import { ColumnsMultipleSelectedPaymentMethod } from '..'
import type { SortingState } from '@tanstack/react-table'
import { IListPaymentMethod } from 'src/types'
import { Refresh } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataPaymentMethod: IListPaymentMethod[]
  selectedFilterIds: IListPaymentMethod[]
  selectedFilterIdsPaymentMethodName: IListPaymentMethod[]
  setSelectedFilterIds: (_key: IListPaymentMethod[]) => void
  setSelectedFilterIdsPaymentMethodName: (_key: IListPaymentMethod[]) => void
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

export function ModalMultipleSelectedPaymentMethod(props: IProps) {
  const {
    openModal,
    toggle,
    dataPaymentMethod,
    selectedFilterIds,
    selectedFilterIdsPaymentMethodName,
    setSelectedFilterIds,
    setSelectedFilterIdsPaymentMethodName,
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
  const [newData, setNewData] = useState<IListPaymentMethod[]>([])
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
        const tempSelectedProductRecipeIds: IListPaymentMethod[] = []

        dataPaymentMethod.forEach((payment: IListPaymentMethod) => {
          tempSelectedProductRecipeIds.push({
            paymentMethodCode: payment.paymentMethodCode,
            paymentMethodName: payment.paymentMethodName
          })
        })
        setSelectedFilterIds(tempSelectedProductRecipeIds)
      } else {
        setSelectedFilterIds([])
      }
    },
    [dataPaymentMethod, setSelectedFilterIds]
  )

  const onCheckSelected = useCallback(
    (row: IListPaymentMethod, event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
        setSelectedFilterIds([
          ...selectedFilterIds,
          { paymentMethodCode: row.paymentMethodCode, paymentMethodName: row.paymentMethodName }
        ])
      } else {
        setSelectedFilterIds(selectedFilterIds.filter(payments => payments.paymentMethodCode !== event.target.value))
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
      setSelectedFilterIds(selectedFilterIdsPaymentMethodName)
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
    selectedFilterIdsPaymentMethodName,
    setGlobalFilter,
    setPagination,
    setSelectedFilterIds,
    toggle
  ])

  /* Effect */
  useEffect(() => {
    const paymentMethod: IListPaymentMethod[] = []
    for (const key in dataPaymentMethod) {
      paymentMethod.push({
        paymentMethodCode: dataPaymentMethod[key]?.paymentMethodCode,
        paymentMethodName: dataPaymentMethod[key]?.paymentMethodName
      })
    }
    setNewData(paymentMethod)
    setIsOpen(openModal)
  }, [dataPaymentMethod, openModal])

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
            Select Payment Method
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Card>
            <MaterialReactTable
              columns={ColumnsMultipleSelectedPaymentMethod(
                selectedFilterIds,
                onSelectedAll,
                onCheckSelected,
                pagination.pageIndex,
                pagination.pageSize,
                newData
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
              renderTopToolbarCustomActions={renderToolbar}
              onPaginationChange={handleChangePagination}
              onGlobalFilterChange={handleChangeSearch}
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
              setSelectedFilterIdsPaymentMethodName(selectedFilterIds)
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
    setSelectedFilterIdsPaymentMethodName,
    sorting,
    toggle
  ])
  return RenderMain
}

export default ModalMultipleSelectedPaymentMethod
