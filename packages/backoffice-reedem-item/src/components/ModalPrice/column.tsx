import { MRT_ColumnDef } from 'material-react-table'
import { IListReedemItem } from 'src/types'
import { Box } from '@mui/material'
import { CoreUtilsNumbro } from '@backoffice/utils'

const columns = (): MRT_ColumnDef<IListReedemItem>[] => [
  {
    accessorKey: 'tierName',
    header: 'Tier',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'coinCost',
    header: 'price using fooma coins',
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())} coins</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  }
]

export default columns
