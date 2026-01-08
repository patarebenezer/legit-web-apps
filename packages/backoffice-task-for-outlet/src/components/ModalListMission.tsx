import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogActions, Button } from '@mui/material'
import MaterialReactTable, { MRT_ColumnDef, MRT_RowSelectionState } from 'material-react-table'
import { MissionProps } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: MissionProps[]
  column: MRT_ColumnDef<MissionProps>[]
  onSelectData: (data: MissionProps[]) => void
}

const ModalListMission = (props: IProps) => {
  const { openModal, toggle, data, column, onSelectData } = props

  const [rowSelection, setRowSelection] = useState<MRT_RowSelectionState>({})
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 })
  const [selectedMission, setSelectedMission] = useState<MissionProps[]>([])

  const listMission = useMemo(
    () =>
      data.slice(
        pagination.pageIndex * pagination.pageSize,
        pagination.pageIndex * pagination.pageSize + pagination.pageSize
      ),
    [data, pagination.pageIndex, pagination.pageSize]
  )

  useEffect(() => {
    const arrMissionId = Object.keys(rowSelection)
    const selectedDataPerPage = listMission.filter(e => arrMissionId.some(id => id === e.missionId))
    setSelectedMission(prev => {
      const temp = [...prev]
      selectedDataPerPage.forEach(e => {
        const find = temp.findIndex(item => item.missionId === e.missionId)
        if (find === -1) {
          temp.push(e)
        }
      })
      return temp.filter(e => arrMissionId.some(id => id === e.missionId))
    })
  }, [listMission, rowSelection])

  // useEffect(() => {
  //   console.log(selectedMission)
  // }, [selectedMission])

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
            data={listMission}
            rowCount={data.length}
            manualPagination
            onPaginationChange={setPagination}
            enableRowSelection
            onRowSelectionChange={setRowSelection}
            getRowId={originalRow => originalRow.missionId}
            state={{ rowSelection, pagination }}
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
  }, [column, data.length, listMission, onSelect, openModal, pagination, rowSelection, toggle])

  return renderMain
}

export default ModalListMission
