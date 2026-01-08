import { useCallback, useEffect, useMemo, useState } from 'react'
import { Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { ColumnsMultipleSelected } from '..'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { IListBrandGroup } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataBrandGroup: any | undefined
  selectedFilterIds: any[]
  setSelectedFilterIds: (_key: IListBrandGroup[]) => void
  selectedFilterIdsGroupName: IListBrandGroup[]
  setSelectedFilterIdsGroupName: (_key: IListBrandGroup[]) => void
  refetch: () => void
}

export function ModalMultipleSelectedGroup(props: IProps) {
  const {
    openModal,
    toggle,
    dataBrandGroup,
    selectedFilterIds,
    setSelectedFilterIds,
    setSelectedFilterIdsGroupName,
    selectedFilterIdsGroupName
  } = props

  /* States */
  const [newData, setNewData] = useState<IListBrandGroup[]>([])
  const [_columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [_selectedFilter, setSelectedFilter] = useState<string[]>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [isSelectionMade, setIsSelectionMade] = useState<boolean>(false)

  /* Function */
  const onSelectedAll = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.checked) {
        const tempSelectedProductRecipeIds: IListBrandGroup[] = []
        dataBrandGroup.forEach((group: string) => {
          tempSelectedProductRecipeIds.push({
            groupBrand: group
          })
        })

        setSelectedFilterIds(tempSelectedProductRecipeIds)
      } else {
        setSelectedFilterIds([])
      }
    },
    [dataBrandGroup, setSelectedFilterIds]
  )

  const onCheckSelected = useCallback(
    (row: IListBrandGroup, event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
        setSelectedFilterIds([...selectedFilterIds, { groupBrand: row.groupBrand }])
      } else {
        setSelectedFilterIds(selectedFilterIds.filter(groups => groups.groupBrand !== event.target.value))
      }
    },
    [selectedFilterIds, setSelectedFilterIds]
  )

  const handleCloseModal = useCallback(() => {
    if (!isSelectionMade) {
      setSelectedFilterIds(selectedFilterIdsGroupName)
      setIsSelectionMade(false)
      toggle?.()
    }
    if (isSelectionMade) {
      setIsSelectionMade(true)
      toggle?.()
    }
  }, [isSelectionMade, selectedFilterIdsGroupName, setSelectedFilterIds, toggle])

  /* Effect */
  useEffect(() => {
    const brandGroup: IListBrandGroup[] = []
    for (const key in dataBrandGroup) {
      brandGroup.push({
        groupBrand: dataBrandGroup[key]
      })
    }
    setNewData(brandGroup)
  }, [dataBrandGroup])

  const RenderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={handleCloseModal} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h6' component='span' sx={{ mb: 2 }}>
            Select Group
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Card>
            <MaterialReactTable
              columns={ColumnsMultipleSelected(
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
              setSelectedFilterIdsGroupName(selectedFilterIds)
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
    setSelectedFilterIdsGroupName,
    sorting,
    toggle
  ])
  return RenderMain
}

export default ModalMultipleSelectedGroup
