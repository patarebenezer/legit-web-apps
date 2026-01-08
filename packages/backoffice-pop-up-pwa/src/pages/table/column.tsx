import { MRT_ColumnDef } from 'material-react-table'
import { IListPopUpPWA } from 'src/types'
import { Box, IconButton, Tooltip } from '@mui/material'
import moment from 'moment'
import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  onClickCoinDetail: (_row: IListPopUpPWA) => void,
  setOpenModalDelete: (_row: IListPopUpPWA) => void,
  visible: boolean
): MRT_ColumnDef<IListPopUpPWA>[] => [
  {
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip
          title='Delete Pop Up PWA'
          sx={{
            display: visible ? 'block' : 'none'
          }}
        >
          <IconButton
            size='large'
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickCoinDetail(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    )
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'ACTIVE'
              ? '#eefbe5'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#ffeae9'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#ff4d49'
              : '#fdb528',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'InActive', value: 'INACTIVE' },
      { text: 'Draft', value: 'DRAFT' }
    ]
  },
  {
    accessorKey: 'popUpId',
    header: 'Pop Up Id',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'popUpTitle',
    header: 'Pop Up Title',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'brandNames',
    header: 'Brand',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => {
      const cellValue: string[] = cell?.getValue<any>()
      return cellValue ? cellValue?.length === 0 ? 'All' : <span>{cellValue.join(', ')}</span> : <span>-</span>
    }
  },
  {
    accessorKey: 'outletNames',
    header: 'Outlet',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => {
      const cellValue: string[] = cell?.getValue<any>()
      return cellValue ? cellValue?.length === 0 ? 'All' : <span>{cellValue.join(', ')}</span> : <span>-</span>
    }
  },
  {
    accessorKey: 'validFrom',
    header: 'Periode',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell, row }) => {
      const cellValue = cell.getValue<string>()

      if (cellValue) {
        const formattedCellValue = moment(cellValue).format('DD MMM YYYY HH:mm')
        const formattedValidTo = moment(row?.original?.validTo).format('DD MMM YYYY HH:mm')

        return <span>{`${formattedCellValue} - ${formattedValidTo}`}</span>
      } else {
        return <span>-</span>
      }
    }
  }
]

export default columns
