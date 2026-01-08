import { MRT_ColumnDef } from 'material-react-table'
import { IListRecipe } from '../types'
import { Box, Tooltip, IconButton, Checkbox } from '@mui/material'
import { EditOutlined } from '@mui/icons-material'
import { FilterFieldNumber, FilterFieldRegex } from 'src/components'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  onClickRecipeEdit: (_row: IListRecipe) => void,
  setOpenModalDelete: () => void,
  pageIndex: number,
  pageSize: number,
  onCheckProduct: (_row: IListRecipe, _event: any) => void,
  selectedProductRecipeIds: string[],
  recipeList: IListRecipe[],
  onSelectAllRecipe: (_e: any) => void
): MRT_ColumnDef<IListRecipe>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => (
      <Checkbox checked={selectedProductRecipeIds.length === recipeList.length} onChange={onSelectAllRecipe} />
    ),
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.recipeProductId}
          checked={selectedProductRecipeIds.includes(row.original.recipeProductId)}
          onChange={e => onCheckProduct(row.original, e)}
        />
        <Tooltip title='Edit Recipe'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickRecipeEdit(row.original)
              }}
            >
              <EditOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    )
  },
  {
    accessorKey: 'productCode',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'productName',
    header: 'Item Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnActions: true
  },
  {
    accessorKey: 'materialProductCode',
    header: 'Material',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'materialProductName',
    header: 'Material Description',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter({ column }) {
      return <FilterFieldRegex id='Material Description' column={column} />
    },
    enableSorting: false
  },
  {
    accessorKey: 'qtyUnit',
    header: 'Qty',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter({ column }) {
      return <FilterFieldNumber id='Qty' column={column} />
    },
    enableSorting: false
  },
  {
    accessorKey: 'unitOfMeasure',
    header: 'U/M',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    enableSorting: false,
    accessorKey: 'substituteProductCode',
    header: 'Subtitute From',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    enableSorting: false,
    accessorKey: 'substituteSeq',
    header: 'Subtitute Priority',
    Cell: ({ cell }) => (cell.getValue<number>() !== -99 ? cell.getValue<string>() : <span>-</span>)
  },
  {
    enableSorting: false,
    accessorKey: 'scrapFactor',
    header: 'Scrap Factor',
    Cell: ({ cell }) => (!isNaN(Number(cell.getValue<string>())) ? cell.getValue<string>() : <span>-</span>)
  },
  {
    enableSorting: false,
    accessorKey: 'deductWarehouseTypeName',
    header: 'Deducted Location',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    enableSorting: false,
    accessorKey: 'isBlackflush',
    header: 'Backflush',
    Cell: ({ cell }) => (cell.getValue<boolean>() === true ? 'Yes' : 'No'),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Yes', value: 'true' },
      { text: 'No', value: 'false' }
    ]
  },
  {
    enableSorting: false,
    accessorKey: 'yield',
    header: 'Yield',
    Cell: ({ cell }) => (!isNaN(Number(cell.getValue<string>())) ? cell.getValue<string>() : <span>-</span>),
    filterFn: 'equals',
    Filter({ column }) {
      return <FilterFieldNumber id='Yield' column={column} />
    }
  },
  {
    enableSorting: false,
    accessorKey: 'yieldUom',
    header: 'Yield UOM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
