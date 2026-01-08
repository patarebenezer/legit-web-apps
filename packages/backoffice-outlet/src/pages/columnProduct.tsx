import { MRT_ColumnDef } from 'material-react-table'
import { IListProduct } from '../types'
import { FormControlLabel, Checkbox, Box } from '@mui/material'
import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (): MRT_ColumnDef<IListProduct>[] => [
  {
    accessorKey: 'productId',
    header: 'Product Id',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'productName',
    header: 'Product Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'price',
    header: 'Outlet Price',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ paddingLeft: '37px' }}>Rp.</Box>{' '}
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    header: 'Promo',
    accessorKey: 'hasPromo',
    enableColumnFilter: false,
    Cell: ({ row }) => <FormControlLabel control={<Checkbox checked={row?.original?.hasPromo} />} label='' />
  },
  {
    header: 'Favorit',
    accessorKey: 'isFavourite',
    enableColumnFilter: false,
    Cell: ({ row }) => <FormControlLabel control={<Checkbox checked={row?.original?.isFavourite} />} label='' />
  },
  {
    header: 'Stock Habis',
    accessorKey: 'hasStock',
    enableColumnFilter: false,
    Cell: ({ row }) => <FormControlLabel control={<Checkbox checked={row?.original?.hasStock} />} label='' />
  }
]

export default columns
