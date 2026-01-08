import { Delete } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { ReactNode } from 'react'
import { IPropsListArea } from 'src/types'

const columnsAreaEdit = (
  inputAreaTitle: (id?: string) => ReactNode,
  inputAreaName: (_id?: string) => ReactNode,
  inputAreaCode: (_id?: string) => ReactNode,
  selectOutlet: (_idx: number) => ReactNode,
  checkedFooma: (_idx: any) => ReactNode,
  uploadAreaImage: (_idx: any) => ReactNode,
  listAreaState: IPropsListArea[],
  handleRemoveRow: (_row: IPropsListArea) => void
): MRT_ColumnDef<IPropsListArea>[] => {
  return [
    {
      accessorKey: 'sequence',
      header: 'No',
      Cell: ({ row }) => row.index + 1,
      size: 10
    },
    {
      accessorKey: 'areaTitle',
      header: 'Area Title',
      enableColumnFilter: false,
      Cell: ({ row }) => inputAreaTitle(row.original.id)
    },
    {
      accessorKey: 'areaName',
      header: 'Area Name',
      enableColumnFilter: false,
      Cell: ({ row }) => inputAreaName(row.original.id)
    },
    {
      accessorKey: 'areaCode',
      header: 'Area Code',
      enableColumnFilter: false,
      Cell: ({ row }) => inputAreaCode(row.original.id)
    },
    {
      accessorKey: 'outletIds',
      header: 'Select Outlet',
      enableColumnFilter: false,
      size: 400,
      Cell: ({ row }) => selectOutlet(row.index)
    },
    {
      accessorKey: 'isShownInFooma',
      header: 'Show On',
      enableColumnFilter: false,
      Cell: ({ row }) => checkedFooma(row.index)
    },
    {
      accessorKey: 'imgUrl',
      header: 'Area Image',
      enableColumnFilter: false,
      Cell: ({ row }) => uploadAreaImage(row.index)
    },
    {
      header: 'Action',
      enableColumnFilter: false,
      Cell: ({ row }) => {
        return (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {listAreaState.length > 1 && (
              <Tooltip title='Delete Area'>
                <IconButton
                  size='large'
                  color='error'
                  disabled={listAreaState.length <= 1}
                  onClick={() => {
                    handleRemoveRow(row.original)
                  }}
                >
                  <Delete />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        )
      }
    }
  ]
}

export default columnsAreaEdit
