import React, { useMemo } from 'react'
import { Dialog, DialogActions, DialogContent, DialogTitle, Button } from '@mui/material'
import MaterialReactTable, { MRT_ColumnDef } from 'material-react-table'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataMenu?: { id: string; name: string }[]
}

export function ModalMultipleMenu(props: IProps) {
  const { openModal, toggle, dataMenu } = props

  const columns = useMemo<MRT_ColumnDef<{ id: string; name: string }>[]>(
    () => [
      {
        header: 'No.',
        Cell: ({ row }) => row.index + 1,
        size: 10
      },
      {
        accessorKey: 'name',
        header: 'Menu name',
        Cell: ({ row }) => row.original.name || '-'
      }
    ],
    []
  )

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} fullWidth>
        <DialogTitle align='center'>Related Menu</DialogTitle>
        <DialogContent>
          <MaterialReactTable
            columns={columns}
            data={dataMenu ?? []}
            enableTopToolbar={false}
            enableColumnActions={false}
            enableStickyHeader
            initialState={{ pagination: { pageSize: 5, pageIndex: 0 } }}
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
          />
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'flex-end' }}>
          <Button color='secondary' variant='outlined' onClick={toggle}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    )
  }, [openModal, toggle, columns, dataMenu])

  return renderMain
}

export default ModalMultipleMenu
