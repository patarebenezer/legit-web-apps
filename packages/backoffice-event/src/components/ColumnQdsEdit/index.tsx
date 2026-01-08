import { Delete } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { ReactNode } from 'react'
import { IPropsListQds } from 'src/types'

const columnsQdsEdit = (
  inputQdsCode: (id?: string) => ReactNode,
  inputQdsName: (id?: string) => ReactNode,
  selectOutlet: (id: number) => ReactNode,
  handleRemoveRowQds: (_row: IPropsListQds) => void
): MRT_ColumnDef<IPropsListQds>[] => {
  return [
    {
      accessorKey: 'sequence',
      header: 'No',
      Cell: ({ row }) => row.index + 1,
      size: 10
    },
    {
      accessorKey: 'queueDisplayCode',
      header: 'QDS Code',
      enableColumnFilter: false,
      Cell: ({ row }) => inputQdsCode(row.original.id)
    },
    {
      accessorKey: 'queueDisplayName',
      header: 'QDS Name',
      enableColumnFilter: false,
      Cell: ({ row }) => inputQdsName(row.original.id)
    },
    {
      accessorKey: 'listOutlet',
      header: 'Select Outlet',
      enableColumnFilter: false,
      size: 400,
      Cell: ({ row }) => selectOutlet(row.index)
    },
    {
      header: 'Action',
      enableColumnFilter: false,
      Cell: ({ row }) => {
        return (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Tooltip title='Delete Qds'>
              <IconButton
                size='large'
                color='error'
                onClick={() => {
                  handleRemoveRowQds(row.original)
                }}
              >
                <Delete />
              </IconButton>
            </Tooltip>
          </Box>
        )
      }
    }
  ]
}

export default columnsQdsEdit
