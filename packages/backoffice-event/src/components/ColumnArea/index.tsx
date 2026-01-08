import { Delete } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { ReactNode } from 'react'
import { IPropsListArea } from 'src/types'

const columnsArea = (
  inputAreaTitle: (_idAreaTitle: number) => ReactNode,
  inputAreaName: (_idAreaName: number) => ReactNode,
  inputAreaCode: (_idAreaCode: number) => ReactNode,
  selectOutlet: (_idOutlet: any) => ReactNode,
  checkedFooma: (_idCheckFooma: any) => ReactNode,
  uploadAreaImage: (_idAreaImage: any) => ReactNode,
  handleRemoveRow: (_row: IPropsListArea, index: number) => void,
  listAreaState: IPropsListArea[]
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
      Cell: ({ row }) => inputAreaTitle(row.index)
    },
    {
      accessorKey: 'areaName',
      header: 'Area Name',
      enableColumnFilter: false,
      Cell: ({ row }) => inputAreaName(row.index)
    },
    {
      accessorKey: 'areaCode',
      header: 'Area Code',
      enableColumnFilter: false,
      Cell: ({ row }) => inputAreaCode(row.index)
    },
    {
      accessorKey: 'outletIds',
      header: 'Select Outlet',
      enableColumnFilter: false,
      size: 400,
      Cell: ({ row }) => selectOutlet(row.index)
    },
    {
      accessorKey: 'showOnFooma',
      header: 'Show On',
      enableColumnFilter: false,
      Cell: ({ row }) => checkedFooma(row.index)
    },
    {
      accessorKey: 'areaImage',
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
                    handleRemoveRow(row.original, row.index)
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

export default columnsArea
