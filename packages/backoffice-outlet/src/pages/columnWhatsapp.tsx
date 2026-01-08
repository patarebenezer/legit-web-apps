import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListWA } from 'src/types'
import { Edit } from '@mui/icons-material'

const columnWA = (setOpenEditDetails: (_row: IListWA) => void, visible: any): MRT_ColumnDef<IListWA>[] => [
  {
    accessorKey: 'name',
    header: 'Message Name',

    size: 20,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Action',
    Cell: ({ row, cell }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                setOpenEditDetails(row.original)
              }}
            >
              <Edit />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false
  }
]

export default columnWA
