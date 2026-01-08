import { useCallback, useEffect, useMemo, useState } from 'react'
import { Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { ColumnsMultipleSelectedPlatform } from '..'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { IListPlatform } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataPlatform: IListPlatform[]
  selectedFilterIds: IListPlatform[]
  selectedFilterIdsPlatformName: IListPlatform[]
  setSelectedFilterIds: (_key: IListPlatform[]) => void
  setSelectedFilterIdsPlatformName: (_key: IListPlatform[]) => void
}

export function ModalMultipleSelectedPlatform(props: IProps) {
  const {
    openModal,
    toggle,
    dataPlatform,
    selectedFilterIds,
    setSelectedFilterIds,
    setSelectedFilterIdsPlatformName,
    selectedFilterIdsPlatformName
  } = props

  /* States */
  const [newData, setNewData] = useState<IListPlatform[]>([])
  const [_columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [isSelectionMade, setIsSelectionMade] = useState<boolean>(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [_selectedFilter, setSelectedFilter] = useState<string[]>([])
  const [sorting, setSorting] = useState<SortingState>([])

  /* Function */
  const onSelectedAll = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.checked) {
        const tempSelectedProductRecipeIds: IListPlatform[] = []

        dataPlatform.forEach((platf: IListPlatform) => {
          tempSelectedProductRecipeIds.push({
            platform: platf.platform
          })
        })

        setSelectedFilterIds(tempSelectedProductRecipeIds)
      } else {
        setSelectedFilterIds([])
      }
    },
    [dataPlatform, setSelectedFilterIds]
  )

  const onCheckSelected = useCallback(
    (row: IListPlatform, event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
        setSelectedFilterIds([...selectedFilterIds, { platform: row.platform }])
      } else {
        setSelectedFilterIds(selectedFilterIds.filter(platfs => platfs.platform !== event.target.value))
      }
    },
    [selectedFilterIds, setSelectedFilterIds]
  )

  const handleCloseModal = useCallback(() => {
    if (!isSelectionMade) {
      setSelectedFilterIds(selectedFilterIdsPlatformName)
      setIsSelectionMade(false)
      toggle?.()
    }
    if (isSelectionMade) {
      setIsSelectionMade(true)
      toggle?.()
    }
  }, [isSelectionMade, selectedFilterIdsPlatformName, setSelectedFilterIds, toggle])

  /* Effect */
  useEffect(() => {
    const ft: IListPlatform[] = []
    for (const key in dataPlatform) {
      ft.push({
        platform: dataPlatform[key]?.platform
      })
    }
    setNewData(ft)
  }, [dataPlatform])

  const RenderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={handleCloseModal} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h6' component='span' sx={{ mb: 2 }}>
            Select Platform
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Card>
            <MaterialReactTable
              columns={ColumnsMultipleSelectedPlatform(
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
              enableTopToolbar={false}
              manualSorting
              enableStickyHeader
              enableStickyFooter
              onColumnFiltersChange={property => {
                setColumnFilters(property)
                setPagination(prev => ({ ...prev, pageIndex: 0 }))
                setSelectedFilter([])
              }}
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
              state={{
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
              setSelectedFilterIdsPlatformName(selectedFilterIds)
              if (toggle) {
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
    handleCloseModal,
    newData,
    onCheckSelected,
    onSelectedAll,
    openModal,
    pagination,
    selectedFilterIds,
    setSelectedFilterIdsPlatformName,
    sorting,
    toggle
  ])
  return RenderMain
}

export default ModalMultipleSelectedPlatform
