import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogActions, Button, Box, Autocomplete, TextField } from '@mui/material'
import MaterialReactTable, { MRT_ColumnDef, MRT_RowSelectionState } from 'material-react-table'
import { IListBrand } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: IListBrand[]
  column: MRT_ColumnDef<IListBrand>[]
  onSelectData: (data: IListBrand[]) => void
  dataSelected: IListBrand[]
}

const ModalListBrand = (props: IProps) => {
  const { openModal, toggle, data, column, onSelectData, dataSelected } = props

  const [rowSelection, setRowSelection] = useState<MRT_RowSelectionState>({})
  const [selectedBrand, setSelectedBrand] = useState<IListBrand[]>([])

  useEffect(() => {
    if (openModal) {
      if (Array.isArray(dataSelected) && dataSelected?.length > 0) {
        const initialRowSelection: MRT_RowSelectionState = {}
        dataSelected.forEach(selected => {
          if (selected?.brandId) {
            initialRowSelection[selected?.brandId?.toString()] = true
          }
        })
        setRowSelection(initialRowSelection)
        setSelectedBrand([...dataSelected])
      } else {
        setRowSelection({})
      }
    }
  }, [dataSelected, openModal])

  useEffect(() => {
    const arrBrandId = Object.keys(rowSelection)
    const selectedDataPerPage = data?.filter(e => arrBrandId?.some(id => id === e?.brandId?.toString()))
    setSelectedBrand(prev => {
      const temp = [...prev]
      selectedDataPerPage?.forEach(e => {
        const find = temp?.findIndex(item => item?.brandId === e?.brandId)
        if (find === -1) {
          temp?.push({
            brandId: e?.brandId,
            brandName: e?.brandName
          })
        }
      })
      return temp?.filter(e => arrBrandId?.some(id => id === e?.brandId?.toString()))
    })
  }, [data, rowSelection])

  const onClose = useCallback(() => {
    setRowSelection({})
    toggle()
  }, [toggle])

  const onSelect = useCallback(() => {
    console.log('selectedBrand', selectedBrand)
    onSelectData(selectedBrand)
    toggle()
  }, [onSelectData, selectedBrand, toggle])

  const handleAutocompleteChange = useCallback(
    (_: any, newValue: IListBrand[]) => {
      const removedBrandIds = selectedBrand
        .filter(prevBrand => !newValue?.find(newBrand => newBrand?.brandId === prevBrand?.brandId))
        .map(brand => brand?.brandId?.toString())
      console.log('newValue', newValue)
      console.log('removedBrandIds', removedBrandIds)

      const updatedRowSelection = { ...rowSelection }

      removedBrandIds.forEach(brandId => {
        if (brandId && updatedRowSelection[brandId]) {
          delete updatedRowSelection[brandId]
        }
      })

      setRowSelection(updatedRowSelection)
      setSelectedBrand(newValue)
    },
    [rowSelection, selectedBrand]
  )

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={onClose} fullWidth maxWidth='md'>
        <DialogTitle variant='h5' sx={{ mx: 'auto', textAlign: 'center' }}>
          Select Brand
        </DialogTitle>
        <DialogContent>
          <Box
            sx={{
              display: 'flex',
              paddingX: '2rem',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItem: 'center',
              rowGap: '1rem'
            }}
          >
            <MaterialReactTable
              columns={column}
              data={data}
              rowCount={data?.length ?? []}
              enablePagination={false}
              enableRowSelection
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              onRowSelectionChange={setRowSelection}
              getRowId={originalRow => originalRow.brandId?.toString()}
              state={{ rowSelection }}
            />
            <Autocomplete
              multiple
              fullWidth
              id='combo-box-demo'
              options={[]}
              disabled={selectedBrand?.length === 0}
              onChange={handleAutocompleteChange}
              noOptionsText=''
              value={selectedBrand as any[]}
              getOptionLabel={(options: any) => options?.brandName}
              renderInput={params => (
                <TextField
                  {...params}
                  className='form-control'
                  placeholder='Added brand'
                  size='small'
                  label='Added brand'
                />
              )}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ mt: 5, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Button onClick={onClose}>Close</Button>
          <Button variant='contained' onClick={onSelect}>
            Select
          </Button>
        </DialogActions>
      </Dialog>
    )
  }, [column, data, handleAutocompleteChange, onClose, onSelect, openModal, rowSelection, selectedBrand])

  return renderMain
}

export default ModalListBrand
