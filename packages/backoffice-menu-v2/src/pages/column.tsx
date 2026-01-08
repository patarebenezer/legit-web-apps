import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IListMenu } from '../types'
import { Box, Tooltip, IconButton, Link } from '@mui/material'
import { RemoveRedEyeOutlined, RotateLeftOutlined } from '@mui/icons-material'
import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickProductDetail: (_row: IListMenu) => void,
  setOpenModalRestore: (_row: IListMenu) => void,
  onClickMenuPriceList: (_row: IListMenu) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListMenu>[] => {
  const renderPrice = (row: MRT_Row<IListMenu>) => {
    if (row.original?.isMultiplePrice) {
      return (
        <Link sx={{ cursor: 'pointer', alignItems: 'flex-end' }} onClick={() => onClickMenuPriceList(row.original)}>
          Multiple Price
        </Link>
      )
    } else if (row.original?.isInclusive) {
      return (
        <span style={{ alignItems: 'flex-end' }}>
          Rp {CoreUtilsNumbro.default.formatCurrency(row.original?.priceAfterTax.toString())}
        </span>
      )
    } else {
      return (
        <span style={{ alignItems: 'flex-end' }}>
          Rp {CoreUtilsNumbro.default.formatCurrency(row.original?.priceBeforeTax.toString())}
        </span>
      )
    }
  }

  return [
    {
      header: 'No.',
      Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      size: 10
    },
    {
      header: 'Action',
      Cell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title='Restore Menu'>
            <IconButton
              disabled={row.original.status === true}
              size='large'
              onClick={() => {
                setOpenModalRestore(row.original)
              }}
            >
              <RotateLeftOutlined />
            </IconButton>
          </Tooltip>
          <Tooltip title='View Details'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickProductDetail(row.original)
                }}
              >
                <RemoveRedEyeOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        </Box>
      ),
      enableColumnFilter: false
    },
    {
      accessorKey: 'status',
      accessorFn: row => (row.status ? 'true' : 'false'),
      header: 'Status',
      Cell: ({ cell }) => (
        <Box
          sx={() => ({
            backgroundColor: cell.getValue<string>() === 'false' ? '#ffeae9' : '#eefbe5',
            borderRadius: '16px',
            color: cell.getValue<string>() === 'false' ? '#ff4d49' : '#72e128',
            maxWidth: '9ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center'
          })}
        >
          {cell.getValue<string>() === 'true' ? 'Active' : 'InActive'}
        </Box>
      ),
      filterFn: 'equals',
      filterVariant: 'select',
      filterSelectOptions: [
        { text: 'Active', value: 'true' },
        { text: 'InActive', value: 'false' }
      ]
    },
    {
      accessorKey: 'productName',
      accessorFn: row => (row.productName ? row.productName : '-'),
      header: 'Menu Name',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    },
    {
      accessorKey: 'productShortName',
      accessorFn: row => (row.productShortName ? row.productShortName : '-'),
      header: 'Menu Short Name',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    },
    {
      accessorKey: 'menuCode',
      accessorFn: row => (row.menuCode ? row.menuCode : '-'),
      header: 'Menu Code',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    },
    {
      accessorKey: 'category',
      accessorFn: row => (row.category ? row.category : '-'),
      header: 'Category',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    },
    {
      accessorKey: 'categoryDetail',
      accessorFn: row => (row.categoryDetail ? row.categoryDetail : '-'),
      header: 'Category Detail',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    },
    {
      accessorKey: 'billOfMaterialId',
      accessorFn: row => (row.billOfMaterialId ? row.billOfMaterialId : '-'),
      header: 'Bill of Material',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    },
    {
      header: 'Price',
      Cell: ({ row }) => <div style={{ textAlign: 'right' }}>{renderPrice(row)}</div>,
      enableColumnFilter: false,
      enableSorting: false
    }
  ]
}
export default columns
