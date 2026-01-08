import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogActions, Button, Box, Autocomplete, TextField } from '@mui/material'
import MaterialReactTable, { MRT_ColumnDef, MRT_RowSelectionState } from 'material-react-table'
import { IListOutlet } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: IListOutlet[]
  column: MRT_ColumnDef<IListOutlet>[]
  onSelectData: (data: IListOutlet[]) => void
  dataSelected: IListOutlet[]
}

const ModalListOutlet = (props: IProps) => {
  const { openModal, toggle, data, column, onSelectData, dataSelected } = props

  const [rowSelection, setRowSelection] = useState<MRT_RowSelectionState>({})
  const [selectedOutlet, setSelectedOutlet] = useState<IListOutlet[]>([])

  useEffect(() => {
    if (openModal) {
      if (!data) {
        return 'Loading..'
      }
      if (Array.isArray(dataSelected) && dataSelected?.length > 0) {
        const initialRowSelection: MRT_RowSelectionState = {}
        dataSelected.forEach(selected => {
          if (selected.outletId) {
            initialRowSelection[selected.outletId.toString()] = true
          } else if (selected.id) {
            initialRowSelection[selected.id.toString()] = true
          }
        })
        setRowSelection(initialRowSelection)
        setSelectedOutlet([...dataSelected])
      } else {
        setRowSelection({})
      }
    }
  }, [dataSelected, openModal])

  useEffect(() => {
    const arrOutletId = Object.keys(rowSelection)
    const selectedDataPerPage = data?.filter(e => arrOutletId?.some(id => id === e?.id?.toString()))
    setSelectedOutlet(prev => {
      const temp = [...prev]
      selectedDataPerPage?.forEach(e => {
        const find = temp?.findIndex(item => item?.id === e?.id)
        if (find === -1) {
          temp?.push({
            id: e?.id,
            outletName: e?.outletName,
            outletCode: e?.outletCode,
            brandId: e?.brandId,
            brandName: e?.brandName
          })
        }
      })
      return temp?.filter(e => arrOutletId?.some(id => id === e?.id?.toString()))
    })
  }, [data, rowSelection])

  const onSelect = useCallback(() => {
    onSelectData(selectedOutlet)
    toggle()
  }, [onSelectData, selectedOutlet, toggle])

  const onClose = useCallback(() => {
    setRowSelection({})
    toggle()
  }, [toggle])

  const handleAutocompleteChange = useCallback(
    (_: any, newValue: IListOutlet[]) => {
      const removedOutletIds = selectedOutlet
        .filter(prevOutlet => !newValue?.find(newOutlet => newOutlet?.id === prevOutlet?.id))
        .map(outlet => outlet?.id?.toString())

      const updatedRowSelection = { ...rowSelection }

      removedOutletIds.forEach(id => {
        if (id && updatedRowSelection[id]) {
          delete updatedRowSelection[id]
        }
      })

      setRowSelection(updatedRowSelection)
      setSelectedOutlet(newValue)
    },
    [rowSelection, selectedOutlet]
  )

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={onClose} fullWidth maxWidth='md'>
        <DialogTitle variant='h5' sx={{ mx: 'auto', textAlign: 'center' }}>
          Select Outlet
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
              rowCount={data?.length ?? 0}
              enablePagination={false}
              enableRowSelection
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              onRowSelectionChange={setRowSelection}
              getRowId={originalRow => originalRow.id?.toString()}
              state={{ rowSelection }}
            />
            <Autocomplete
              multiple
              fullWidth
              id='combo-box-demo'
              options={[]}
              disabled={selectedOutlet?.length === 0}
              onChange={handleAutocompleteChange}
              noOptionsText=''
              value={selectedOutlet as any[]}
              getOptionLabel={(options: any) => options?.outletName}
              renderInput={params => (
                <TextField
                  {...params}
                  className='form-control'
                  placeholder='Added outlet'
                  size='small'
                  label='Added outlet'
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
  }, [column, data, handleAutocompleteChange, onClose, onSelect, openModal, rowSelection, selectedOutlet])

  return renderMain
}

export default ModalListOutlet
