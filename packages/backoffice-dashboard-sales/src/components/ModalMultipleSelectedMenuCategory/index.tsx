import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
  Typography
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { ColumnsMultipleSelectedMenuCategory } from '..'
import type { SortingState } from '@tanstack/react-table'
import { IListMenuCategory } from 'src/types'
import { Refresh } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataMenuCategory: IListMenuCategory[]
  selectedFilterId: IListMenuCategory[]
  selectedFilterIdsMenuCategoryName: IListMenuCategory[]
  setSelectedFilterId: (_key: IListMenuCategory[]) => void
  setSelectedFilterIdsMenuCategoryName: (_key: IListMenuCategory[]) => void
  isError?: boolean | undefined
  isLoading?: boolean | undefined
  isFetching?: boolean | undefined
  globalFilter?: string | undefined
  setGlobalFilter?: (_key: string) => void
  dataRow: any
  pagination: any
  setPagination: any
  refetch: () => void
}

export function ModalMultipleSelectedMenuCategory(props: IProps) {
  const {
    openModal,
    toggle,
    dataMenuCategory,
    selectedFilterId,
    selectedFilterIdsMenuCategoryName,
    setSelectedFilterId,
    setSelectedFilterIdsMenuCategoryName,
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
  const [newData, setNewData] = useState<IListMenuCategory[]>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [isSelectionMade, setIsSelectionMade] = useState<boolean>(false)

  /* Function */
  const onSelectedAll = useCallback(() => {
    const tempSelectedProductRecipeIds: IListMenuCategory[] = []

    if (selectedFilterId.length === dataMenuCategory.length) {
      setSelectedFilterId([])
    } else {
      dataMenuCategory.forEach((menuCategory: IListMenuCategory) => {
        tempSelectedProductRecipeIds.push({
          menuCategoryId: menuCategory.menuCategoryId,
          menuCategoryName: menuCategory.menuCategoryName
        })
      })

      setSelectedFilterId(tempSelectedProductRecipeIds)
    }
  }, [dataMenuCategory, selectedFilterId, setSelectedFilterId])

  const onCheckSelected = useCallback(
    (row: IListMenuCategory, event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
        setSelectedFilterId(prev => [
          ...prev,
          { menuCategoryId: row.menuCategoryId, menuCategoryName: row.menuCategoryName }
        ])
      } else {
        setSelectedFilterId(prev => prev.filter(menuCategory => menuCategory.menuCategoryId !== event.target.value))
      }
    },
    [setSelectedFilterId]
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
      setSelectedFilterId(selectedFilterIdsMenuCategoryName)
      setIsSelectionMade(false)
      toggle && toggle()
      if (setGlobalFilter) {
        setGlobalFilter('')
      }
    }
    if (isSelectionMade) {
      setIsSelectionMade(true)
      toggle && toggle()
      if (setGlobalFilter) {
        setGlobalFilter('')
      }
    }
  }, [isSelectionMade, selectedFilterIdsMenuCategoryName, setGlobalFilter, setSelectedFilterId, toggle])

  /* Effect */
  useEffect(() => {
    const menuCategory: IListMenuCategory[] = []
    for (const key in dataMenuCategory) {
      if (dataMenuCategory.hasOwnProperty(key)) {
        menuCategory.push({
          menuCategoryId: dataMenuCategory[key]?.menuCategoryId,
          menuCategoryName: dataMenuCategory[key]?.menuCategoryName
        })
      }
    }
    setNewData(menuCategory)
  }, [dataMenuCategory])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={handleCloseModal} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h6' component='span' sx={{ mb: 2 }}>
              Select Menu Category
            </Typography>
          </DialogTitle>
          <DialogContent>
            <MaterialReactTable
              columns={ColumnsMultipleSelectedMenuCategory(
                selectedFilterId,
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
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'start' }}>
            <Box sx={{ display: 'flex', gap: '1rem' }}>
              <Button
                size='large'
                color='primary'
                variant='contained'
                onClick={() => {
                  setSelectedFilterIdsMenuCategoryName(selectedFilterId)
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
            </Box>
          </DialogActions>
        </Dialog>
      </>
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
    selectedFilterId,
    setGlobalFilter,
    setSelectedFilterIdsMenuCategoryName,
    sorting,
    toggle
  ])
  return RenderMain
}

export default ModalMultipleSelectedMenuCategory
