import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogActions, Button, Autocomplete, TextField } from '@mui/material'
import MaterialReactTable, { MRT_ColumnDef, MRT_RowSelectionState } from 'material-react-table'
import { MissionProps } from 'src/types'
import { useGetListMission } from 'src/hooks'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: MissionProps[]
  rowTotal: number
  handleChangePagination: any
  pagination: any
  column: MRT_ColumnDef<MissionProps>[]
  onSelectData: (data: MissionProps[]) => void
  dataSelected?: MissionProps[]
}

const ModalListMission = (props: IProps) => {
  const { openModal, toggle, data, column, onSelectData, rowTotal, handleChangePagination, pagination, dataSelected } =
    props

  const [rowSelection, setRowSelection] = useState<MRT_RowSelectionState>({})
  const [selectedMission, setSelectedMission] = useState<MissionProps[]>([])
  const { data: listMissions } = useGetListMission({
    globalFilter: '',
    pagination
  })

  useEffect(() => {
    if (openModal) {
      if (Array.isArray(dataSelected) && dataSelected?.length > 0) {
        const initialRowSelection: MRT_RowSelectionState = {}
        dataSelected.forEach(selected => {
          if (selected.missionId) {
            initialRowSelection[selected.missionId.toString()] = true
          } else if (selected.id) {
            initialRowSelection[selected.id.toString()] = true
          }
        })
        setRowSelection(initialRowSelection)
        setSelectedMission([...dataSelected])
      } else {
        setRowSelection({})
      }
    }
  }, [data, dataSelected, openModal])

  useEffect(() => {
    const arrMissionId = Object.keys(rowSelection)
    const selectedDataPerPage = data?.filter(e => arrMissionId?.some(id => id === e?.id?.toString()))
    setSelectedMission(prev => {
      const temp = [...prev]
      selectedDataPerPage?.forEach(e => {
        const find = temp?.findIndex(item => item?.id === e?.id)
        if (find === -1) {
          temp?.push({
            id: e?.id,
            missionName: e?.missionName,
            missionId: e?.id ?? e?.missionId,
            validTo: e?.validTo,
            validFrom: e?.validFrom
          })
        }
      })
      return temp?.filter(e => arrMissionId?.some(id => id === e?.id?.toString()))
    })
  }, [data, rowSelection])

  const handleAutocompleteChange = useCallback(
    (_: any, newValue: MissionProps[]) => {
      const removedMissionIds = selectedMission
        .filter(prevMission => !newValue?.find(newOutlet => newOutlet?.id === prevMission?.id))
        .map(mission => mission?.id?.toString())

      const updatedRowSelection = { ...rowSelection }

      removedMissionIds.forEach(id => {
        if (id && updatedRowSelection[id]) {
          delete updatedRowSelection[id]
        }
      })

      setRowSelection(updatedRowSelection)
      setSelectedMission(newValue)
    },
    [rowSelection, selectedMission]
  )

  const onSelect = useCallback(() => {
    onSelectData(selectedMission)
    toggle()
  }, [onSelectData, selectedMission, toggle])

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='md'>
        <DialogTitle variant='h5' sx={{ mx: 'auto', textAlign: 'center' }}>
          Select Mission
        </DialogTitle>
        <DialogContent>
          <MaterialReactTable
            columns={column}
            data={listMissions?.data ?? []}
            rowCount={rowTotal}
            manualPagination
            onPaginationChange={handleChangePagination}
            enableRowSelection
            onRowSelectionChange={setRowSelection}
            getRowId={originalRow => originalRow.id as string}
            state={{ rowSelection, pagination }}
          />
          <Autocomplete
            multiple
            fullWidth
            id='combo-box-demo'
            options={[]}
            disabled={selectedMission?.length === 0}
            onChange={handleAutocompleteChange}
            noOptionsText=''
            value={selectedMission as any[]}
            getOptionLabel={(options: any) => options?.missionName}
            renderInput={params => (
              <TextField
                {...params}
                className='form-control'
                placeholder='Added mission'
                size='small'
                label='Added mission'
              />
            )}
          />
        </DialogContent>
        <DialogActions sx={{ mt: 5, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Button onClick={toggle}>Close</Button>
          <Button variant='contained' onClick={onSelect}>
            Select
          </Button>
        </DialogActions>
      </Dialog>
    )
  }, [
    column,
    handleAutocompleteChange,
    handleChangePagination,
    listMissions?.data,
    onSelect,
    openModal,
    pagination,
    rowSelection,
    rowTotal,
    selectedMission,
    toggle
  ])

  return renderMain
}

export default ModalListMission
